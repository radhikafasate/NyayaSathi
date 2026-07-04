import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [activeLang, setActiveLang] = useState("english");
  
  return (
    <div className="flex h-screen overflow-hidden bg-[#f8f7f4]"> 
      <Sidebar activeLang={activeLang} onLangChange={setActiveLang} />
      <ChatWindow activeLang={activeLang} />
    </div>
  );
} 