import mongoose from "mongoose";

const seatSchema = new mongoose.Schema(
  {
    seatNumber: {
      type: Number,
      unique: true,
      required: true,
    },

    status: {
      type: String,
      enum: ["free", "occupied"],
      default: "free",
    },

    occupiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Seat", seatSchema);
