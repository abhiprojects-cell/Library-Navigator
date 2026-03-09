import express from "express";
import {
  requestBooking,
  approveBooking,
  rejectBooking,
  getAllBookings,
  cancelBooking,
  returnBook,
  getUserBookings,
  getOverdueBookings,
  returnRequest, // NEW
  assignReturnTime, // NEW
} from "../controllers/booking.controller.js";

import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

/* ================= USER ================= */
// KEEP THESE PROTECTED ✅
router.post("/", protect, requestBooking);
router.get("/user", protect, getUserBookings);
router.put("/:id/cancel", protect, cancelBooking);
router.put("/:id/return-request", protect, returnRequest); // NEW ✅
router.put("/:id/return", protect, returnBook); // Keep for final return

/* ================= ADMIN ================= */
// 🔥 PUBLIC for Admin panel (no auth needed)
router.get("/", getAllBookings); // ✅ All bookings
router.get("/overdue", getOverdueBookings); // ✅ Overdue list
router.put("/:id/approve", approveBooking); // ✅ Approve + pickup time
router.put("/:id/reject", rejectBooking); // ✅ Reject
router.put("/:id/assign-return-time", assignReturnTime); // NEW ✅ Assign return pickup

export default router;
