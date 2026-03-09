import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import http from "http";
import { Server } from "socket.io";
import seatRoutes from "./src/routes/seat.routes.js"; // ✅ ADD

dotenv.config();
connectDB();

const PORT = process.env.PORT || 5000;

let messages = [];
let onlineUsers = 0;
const typingSockets = new Set();

const bannedWords = ["fuck", "shit", "ass", "bitch"];

const cleanText = (text) => {
  return bannedWords.reduce((result, word) => {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    return result.replace(regex, "***");
  }, text);
};

const server = http.createServer(app);

/* 🔥 SOCKET SETUP */
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"],
  },
});

/* ================= SEAT ROUTES ================= */
app.use("/api/seats", seatRoutes(io)); // ✅ ADD

/* ================= SOCKET LOGIC ================= */

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  onlineUsers++;
  io.emit("online", onlineUsers);

  socket.emit("oldMessages", messages.slice(-50));

  socket.on("typing", (isTyping) => {
    if (isTyping) typingSockets.add(socket.id);
    else typingSockets.delete(socket.id);

    io.emit("typing", typingSockets.size > 0);
  });

  socket.on("sendMessage", (data) => {
    if (!data.message?.trim() || data.message.length > 500) return;

    const msg = {
      id: Date.now().toString(),
      username: data.username || "Anonymous",
      message: cleanText(data.message),
      createdAt: new Date(),
    };

    messages.push(msg);
    if (messages.length > 1000) messages.shift();

    io.emit("newMessage", msg);
  });

  socket.on("disconnect", () => {
    typingSockets.delete(socket.id);
    onlineUsers = Math.max(0, onlineUsers - 1);

    io.emit("online", onlineUsers);
    io.emit("typing", typingSockets.size > 0);

    console.log("❌ User disconnected");
  });
});

/* ================= SERVER ================= */

server.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});
