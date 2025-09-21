"use client";
import Image from "next/image";
import Sidebar from "./components/Sidebar";
import ChatSection from "./components/ChatSection";
import ChatWithInput from "./components/ChatWithInput";
import { useState } from "react";

export default function Home() {
  const [userPrompts, setUserPrompts] = useState([]);
  const [modelEnabled, setModelEnabled] = useState({
    chatgpt: true,
    gemini: true,
    deepseek: true,
  });

  return (
    <div className="flex h-screen">
      <Sidebar userPrompts={userPrompts} />
      <ChatWithInput
        setUserPrompts={setUserPrompts}
        modelEnabled={modelEnabled}
        setModelEnabled={setModelEnabled}
      />
    </div>
  );
}
