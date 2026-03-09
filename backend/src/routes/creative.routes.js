import express from "express";
import Creative from "../models/Creative.js";
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

/* ================= MULTER + CLOUDINARY ================= */

const storage = new CloudinaryStorage({
  cloudinary,
  params: async () => ({
    folder: "creatives",
    resource_type: "auto", // auto detect image/video
  }),
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
});

/* ================= GET ALL CREATIVES ================= */

router.get("/", async (req, res) => {
  try {
    const data = await Creative.find().sort({ _id: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= CREATE CREATIVE ================= */

router.post("/", upload.single("media"), async (req, res) => {
  try {
    let creative;

    // IMAGE / VIDEO
    if (req.file) {
      const isImage = req.file.mimetype.startsWith("image");

      creative = new Creative({
        title: req.body.title,
        description: req.body.description,
        url: req.file.path,
        type: isImage ? "image" : "video",
      });
    }

    // YOUTUBE LINK
    else {
      creative = new Creative({
        title: req.body.title,
        description: req.body.description,
        url: req.body.url,
        type: "youtube",
      });
    }

    await creative.save();
    res.json(creative);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

/* ================= DELETE CREATIVE ================= */

router.delete("/:id", async (req, res) => {
  try {
    await Creative.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
