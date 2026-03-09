import mongoose from "mongoose";

const creativeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    url: { type: String, required: true },

    type: {
      type: String,
      enum: ["image", "video", "youtube"],
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Creative", creativeSchema);
