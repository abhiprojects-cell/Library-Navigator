import express from "express";
import Seat from "../models/Seats.js";
import { protect } from "../middleware/auth.js";

export default function seatRoutes(io) {
  const router = express.Router();

  /* INIT SEATS (RUN ONCE) */
  router.post("/init", async (req, res) => {
    for (let i = 1; i <= 50; i++) {
      await Seat.updateOne(
        { seatNumber: i },
        { seatNumber: i },
        { upsert: true },
      );
    }
    res.json("Seats initialized");
  });

  /* GET ALL */
  router.get("/", async (req, res) => {
    const seats = await Seat.find().sort("seatNumber");
    res.json(seats);
  });

  /* OCCUPY */
  router.post("/occupy", protect, async (req, res) => {
    const { seatNumber } = req.body;

    const existing = await Seat.findOne({ occupiedBy: req.user._id });
    if (existing) return res.status(400).json("Leave current seat first");

    const seat = await Seat.findOne({ seatNumber });

    if (seat.status === "occupied")
      return res.status(400).json("Seat already taken");

    seat.status = "occupied";
    seat.occupiedBy = req.user._id;

    await seat.save();

    io.emit("seatUpdated", seat);

    res.json(seat);
  });

  /* LEAVE */
  router.post("/leave", protect, async (req, res) => {
    const seat = await Seat.findOne({ occupiedBy: req.user._id });

    if (!seat) return res.status(400).json("No seat occupied");

    seat.status = "free";
    seat.occupiedBy = null;

    await seat.save();

    io.emit("seatUpdated", seat);

    res.json(seat);
  });

  return router;
}
