import express from "express";
import cors from "cors";
import bookRoutes from "./routes/book.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import importantMessageRoutes from "./routes/importantMessage.routes.js";
import creativeRoutes from "./routes/creative.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// middlewares
app.use(cors());
app.use((req, res, next) => {
  if (req.method === "DELETE") return next();
  express.json()(req, res, next);
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/important-message", importantMessageRoutes);
app.use("/api/creative", creativeRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

export default app;
