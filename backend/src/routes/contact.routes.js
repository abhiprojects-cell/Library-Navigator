import express from "express";
import {
  sendContactMessage,
  getAllContactMessages,
} from "../controllers/contact.controller.js";

const router = express.Router();

// user
router.post("/", sendContactMessage);

// admin
router.get("/", getAllContactMessages);

export default router;
