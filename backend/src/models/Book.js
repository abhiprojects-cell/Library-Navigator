import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
      enum: [
        "All Departments",
        "General Engineering",
        "Mechanical Engineering",
        "Electrical & Electronics Engineering",
        "Computer Science & Engineering",
        "Basic Science & Humanities",
        "Civil Engineering",
      ],
    },
    description: {
      type: String,
    },
    image: {
      type: String,
    },
    totalCopies: {
      type: Number,
      required: true,
    },
    availableCopies: {
      type: Number,
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Book", bookSchema);
