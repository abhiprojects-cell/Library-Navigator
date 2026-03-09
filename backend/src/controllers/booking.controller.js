import Booking from "../models/Booking.js";
import mongoose from "mongoose";
import Book from "../models/Book.js";
import { calculateFine } from "../utils/fineCalculator.js";

/**
 * 📩 USER requests a book (AUTH REQUIRED)
 */
export const requestBooking = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ message: "Invalid book id" });
    }

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    // Prevent duplicate pending booking
    const existing = await Booking.findOne({
      book: bookId,
      user: userId,
      status: "PENDING",
    });

    if (existing) {
      return res.status(400).json({
        message: "You already requested this book",
      });
    }

    const booking = await Booking.create({
      book: bookId,
      user: userId,
    });

    res.status(201).json({
      message: "Booking request sent",
      booking,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * ✅ ADMIN approve (sets pickup time)
 */
export const approveBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("book");

    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.status !== "PENDING")
      return res.status(400).json({ message: "Already processed" });
    if (booking.book.availableCopies <= 0)
      return res.status(400).json({ message: "Book not available" });

    // Update book availability
    booking.book.availableCopies -= 1;
    if (booking.book.availableCopies === 0) {
      booking.book.isAvailable = false;
    }
    await booking.book.save();

    // Set dates
    const pickupTime = new Date(); // Today's date/time for pickup
    const takenDate = new Date(); // Today's date for taken date
    const returnDate = new Date(takenDate.getTime() + 14 * 24 * 60 * 60 * 1000); // 14 days from today

    booking.status = "APPROVED";
    booking.pickupTime = pickupTime; // Same day pickup
    booking.takenDate = takenDate; // Same day taken
    booking.returnDate = returnDate; // 14 days later

    await booking.save();

    res.json({
      message: `Booking approved! Pickup on ${pickupTime.toLocaleDateString()}`,
      booking,
    });
  } catch (err) {
    console.error("Approve error:", err);
    res.status(500).json({ message: err.message });
  }
};

/**
 * ❌ ADMIN reject
 */
export const rejectBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) return res.status(404).json({ message: "Booking not found" });

  booking.status = "REJECTED";
  await booking.save();

  res.json({ message: "Booking rejected", booking });
};

/**
 * 📋 ADMIN all bookings
 */
export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("book")
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  res.json(bookings);
};

/**
 * ❌ USER cancel (pending only)
 */
export const cancelBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) return res.status(404).json({ message: "Not found" });

  if (booking.status !== "PENDING") {
    return res
      .status(400)
      .json({ message: "Cannot cancel non-pending booking" });
  }

  booking.status = "CANCELLED";
  await booking.save();

  res.json({ message: "Cancelled", booking });
};

/**
 * 🔄 STUDENT requests return (APPROVED → RETURN_REQUESTED)
 */
export const returnRequest = async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("book");

  if (!booking) return res.status(404).json({ message: "Booking not found" });
  if (booking.status !== "APPROVED") {
    return res
      .status(400)
      .json({ message: "Can only request return for approved books" });
  }

  booking.status = "RETURN_REQUESTED";
  booking.returnRequestDate = new Date();

  await booking.save();

  res.json({ message: "Return request sent to admin", booking });
};

/**
 * ⏰ ADMIN assigns return pickup time (RETURN_REQUESTED → RETURN_APPROVED)
 */
export const assignReturnTime = async (req, res) => {
  try {
    const { pickupTime } = req.body;

    if (!pickupTime) {
      return res.status(400).json({ message: "Pickup time required" });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.status !== "RETURN_REQUESTED") {
      return res
        .status(400)
        .json({ message: "Can only assign time for return requests" });
    }

    booking.status = "RETURN_APPROVED";
    booking.returnPickupTime = new Date(pickupTime);

    await booking.save();

    res.json({
      message: `Return pickup assigned for ${new Date(pickupTime).toLocaleDateString()}`,
      booking,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * ✅ ADMIN final return confirmation (RETURN_APPROVED → RETURNED)
 */
export const returnBook = async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("book");

  if (!booking) return res.status(404).json({ message: "Booking not found" });
  if (booking.status !== "RETURN_APPROVED") {
    return res.status(400).json({ message: "Must be return-approved first" });
  }

  // Update book availability
  booking.book.availableCopies += 1;
  booking.book.isAvailable = true;
  await booking.book.save();

  booking.status = "RETURNED";
  booking.returnedDate = new Date();

  await booking.save();

  res.json({ message: "Book returned successfully", booking });
};

/**
 * 👤 USER profile bookings
 */
export const getUserBookings = async (req, res) => {
  const userId = req.user.id;

  const bookings = await Booking.find({ user: userId })
    .populate("book")
    .sort({ createdAt: -1 });

  const enriched = bookings.map((b) => {
    let fineInfo = { overdueDays: 0, fine: 0, isOverdue: false };

    if (b.status === "APPROVED") {
      fineInfo = calculateFine(b.returnDate);
    }

    return { ...b.toObject(), fineInfo };
  });

  res.json(enriched);
};

/**
 * ⏰ ADMIN overdue bookings
 */
export const getOverdueBookings = async (req, res) => {
  const bookings = await Booking.find({ status: "APPROVED" }).populate("book");

  const overdue = bookings
    .map((b) => ({
      ...b.toObject(),
      fineInfo: calculateFine(b.returnDate),
    }))
    .filter((b) => b.fineInfo.isOverdue);

  res.json(overdue);
};
