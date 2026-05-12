import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import authRoutes from "./routes/authRoutes.js";
import { verifyToken } from "./middleware/authMiddleware.js";
import messageRoutes from "./routes/messageRoutes.js";
import Message from "./models/Message.js";


dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket setup
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// Middleware
app.use(express.json());
app.use(cors());

// API routes
app.use("/api/messages", messageRoutes);

// Routes
app.use("/api/auth", authRoutes);

// Protected test route
app.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected route accessed ✅",
    userId: req.userId
  });
});



// Socket connection
const users = {}; // store userId → socketId

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Save userId with socket
  socket.on("addUser", (userId) => {
    users[userId] = socket.id;
    console.log("Users:", users);
  });

  // Send message to specific user
  socket.on("sendMessage", ({ senderId, receiverId, text }) => {
    const receiverSocketId = users[receiverId];

    if (receiverSocketId) {
      io.to(receiverSocketId).emit("receiveMessage", {
        senderId,
        text
      });
    }
  });

  // Remove user on disconnect
  socket.on("disconnect", () => {
    for (let userId in users) {
      if (users[userId] === socket.id) {
        delete users[userId];
      }
    }
    console.log("User disconnected:", socket.id);
  });
});

// DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});