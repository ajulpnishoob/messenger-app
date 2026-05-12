import { useEffect } from "react";
import { io } from "socket.io-client";

function App() {
  useEffect(() => {
    const socket = io("http://localhost:5000");

    const myUserId = "user1"; // simulate logged in user
    const receiverId = "user2";

    // Register user
    socket.emit("addUser", myUserId);

    // Send message
    socket.emit("sendMessage", {
      senderId: myUserId,
      receiverId: receiverId,
      text: "Hello private message"
    });

    // Receive message
    socket.on("receiveMessage", (data) => {
      console.log("Private message:", data);
    });

  }, []);

  return <h1>Private Chat Test</h1>;
}

export default App;