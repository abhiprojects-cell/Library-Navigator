import express from "express";
import {
  getImportantMessage,
  addImportantMessage,
  deleteImportantMessage,
} from "../controllers/importantMessage.controller.js";

const router = express.Router();

// user
router.get("/", getImportantMessage);

// admin
router.post("/", addImportantMessage);
router.delete("/", deleteImportantMessage);

export default router;
