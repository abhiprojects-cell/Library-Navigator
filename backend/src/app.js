import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import bookRoutes from "./routes/book.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import importantMessageRoutes from "./routes/importantMessage.routes.js";
import creativeRoutes from "./routes/creative.routes.js";

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(cors());
app.use(express.json());

/* ================= ROUTES ================= */

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/important-message", importantMessageRoutes);
app.use("/api/creative", creativeRoutes);

/* ================= TEST ROUTE ================= */

app.get("/", (req, res) => {
  res.send("Library Navigator Backend Running 🚀");
});

export default app;
