import express from "express";
import Seat from "../models/Seats.js";
import { protect } from "../middleware/auth.js";

export default function seatRoutes(io) {

  const router = express.Router();

  /* ================= INIT SEATS (RUN ONCE) ================= */

  router.post("/init", async (req, res) => {

    try {

      for (let i = 1; i <= 50; i++) {

        await Seat.updateOne(
          { seatNumber: i },
          {
            seatNumber: i,
            status: "free",
            occupiedBy: null
          },
          { upsert: true }
        );

      }

      res.json("Seats initialized");

    } catch (error) {

      console.error("Seat Init Error:", error);
      res.status(500).json("Seat initialization failed");

    }

  });


  /* ================= GET ALL SEATS ================= */

  router.get("/", async (req, res) => {

    try {

      const seats = await Seat.find().sort({ seatNumber: 1 });

      res.json(seats);

    } catch (error) {

      res.status(500).json("Failed to fetch seats");

    }

  });


  /* ================= OCCUPY SEAT ================= */

  router.post("/occupy", protect, async (req, res) => {

    try {

      const { seatNumber } = req.body;

      if (!seatNumber)
        return res.status(400).json("Seat number required");


      /* Check if user already has a seat */

      const existingSeat = await Seat.findOne({
        occupiedBy: req.user._id
      });


      if (existingSeat) {

        /* If user clicks same seat again */

        if (existingSeat.seatNumber === seatNumber)
          return res.json(existingSeat);


        /* Free previous seat */

        existingSeat.status = "free";
        existingSeat.occupiedBy = null;

        await existingSeat.save();

        io.emit("seatUpdated", existingSeat);

      }


      /* Find new seat */

      const seat = await Seat.findOne({ seatNumber });

      if (!seat)
        return res.status(404).json("Seat not found");


      if (seat.status === "occupied")
        return res.status(400).json("Seat already taken");


      /* Occupy seat */

      seat.status = "occupied";
      seat.occupiedBy = req.user._id;

      await seat.save();


      /* Realtime update */

      io.emit("seatUpdated", seat);


      res.json(seat);

    } catch (error) {

      console.error("Occupy Seat Error:", error);
      res.status(500).json("Error occupying seat");

    }

  });


  /* ================= LEAVE SEAT ================= */

  router.post("/leave", protect, async (req, res) => {

    try {

      const seat = await Seat.findOne({
        occupiedBy: req.user._id
      });

      if (!seat)
        return res.status(400).json("No seat occupied");


      seat.status = "free";
      seat.occupiedBy = null;

      await seat.save();


      /* Realtime update */

      io.emit("seatUpdated", seat);


      res.json(seat);

    } catch (error) {

      console.error("Leave Seat Error:", error);
      res.status(500).json("Error leaving seat");

    }

  });


  /* ================= RESET ALL SEATS (ADMIN) ================= */

  router.post("/reset", protect, async (req, res) => {

    try {

      if (req.user.role !== "ADMIN")
        return res.status(403).json("Admin only");


      await Seat.updateMany(
        {},
        { status: "free", occupiedBy: null }
      );


      io.emit("allSeatsReset");


      res.json("All seats reset");

    } catch (error) {

      console.error("Seat Reset Error:", error);
      res.status(500).json("Reset failed");

    }

  });


  return router;

}