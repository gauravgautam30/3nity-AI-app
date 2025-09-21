import React from "react";
import Image from "next/image";
import { Switch } from "./ui/switch";
import ChatGPT from "./ChatGpt";
import DeepSeek from "./DeepSeek";
import Gemini from "./Gemini";

const ChatSection = ({ modelEnabled, setModelEnabled }) => {
  return (
    <div className="flex h-screen w-full">
      <ChatGPT modelEnabled={modelEnabled} setModelEnabled={setModelEnabled} />
      <Gemini modelEnabled={modelEnabled} setModelEnabled={setModelEnabled} />
      <DeepSeek modelEnabled={modelEnabled} setModelEnabled={setModelEnabled} />
    </div>
  );
};

export default ChatSection;
