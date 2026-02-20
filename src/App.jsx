import { useState } from "react";
import { ChatInput } from "./components/ChatInput";
import "./App.css";
import ChatMessages from "./components/ChatMessages";

function App() {
  const [chatMessages, setChatMessage] = useState([
    {
      message: "hello chatbot",
      sender: "user",
      id: "1",
    },
    {
      message: "Hello! How can i help you?",
      sender: "robot",
      id: "2",
    },
    {
      message: "Can you get me todays date?",
      sender: "user",
      id: "3",
    },
    {
      message: "Today is September 27",
      sender: "robot",
      id: "4",
    },
  ]);
  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput chatMessages={chatMessages} setChatMessage={setChatMessage} />
    </div>
  );
}

export default App;
