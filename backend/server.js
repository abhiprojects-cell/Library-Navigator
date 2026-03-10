import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import http from "http";
import { Server } from "socket.io";
import seatRoutes from "./src/routes/seat.routes.js";

/* ================= SERVER INIT ================= */

const startServer = async () => {

  try {

    /* 1️⃣ CONNECT DATABASE */

    await connectDB();


    /* 2️⃣ CREATE SERVER */

    const PORT = process.env.PORT || 5000;

    const server = http.createServer(app);


    /* 3️⃣ SOCKET.IO */

    const io = new Server(server, {

      cors:{
        origin:[
          "http://localhost:5173",
          "http://localhost:5174"
        ],
        methods:["GET","POST"]
      }

    });


    /* 4️⃣ SEAT ROUTES */

    app.use("/api/seats", seatRoutes(io));


    /* ================= CHAT SYSTEM ================= */

    let messages = [];

    const typingSockets = new Set();

    const bannedWords = ["fuck","shit","ass","bitch"];


    const cleanText = (text) => {

      return bannedWords.reduce((result,word)=>{

        const regex = new RegExp(`\\b${word}\\b`,"gi");

        return result.replace(regex,"***");

      },text);

    };


    /* ================= SOCKET CONNECTION ================= */

    io.on("connection",(socket)=>{

      console.log("✅ User connected:",socket.id);


      /* ONLINE COUNT */

      io.emit("online",io.engine.clientsCount);

      console.log(`Current users online: ${io.engine.clientsCount}`);


      /* SEND LAST 50 MESSAGES */

      socket.emit("oldMessages",messages.slice(-50));


      /* TYPING EVENT */

      socket.on("typing",(isTyping)=>{

        if(isTyping) typingSockets.add(socket.id);
        else typingSockets.delete(socket.id);

        io.emit("typing",typingSockets.size > 0);

      });


      /* SEND MESSAGE */

      socket.on("sendMessage",(data)=>{

        if(!data.message?.trim() || data.message.length > 500) return;

        const msg = {

          id:Date.now().toString(),

          username:data.username || "Anonymous",

          message:cleanText(data.message),

          createdAt:new Date()

        };


        messages.push(msg);

        if(messages.length > 1000) messages.shift();


        io.emit("newMessage",msg);

      });


      /* DISCONNECT */

      socket.on("disconnect",()=>{

        typingSockets.delete(socket.id);

        io.emit("online",io.engine.clientsCount);

        console.log("❌ User disconnected");

      });

    });


    /* ================= START SERVER ================= */

    server.listen(PORT,()=>{

      console.log(`🔥 Server running on port ${PORT}`);

    });


  } catch(error){

    console.error("Critical Server Error:",error);

    process.exit(1);

  }

};

startServer();