import express from "express";

import {
  sendMessage,
  getMessages
} from "../controllers/messageController.js";

const router = express.Router();

// Send message
router.post("/", sendMessage);

// Get chat history
router.get("/:senderId/:receiverId", getMessages);

export default router