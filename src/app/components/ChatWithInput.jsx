"use client";
import React, { useState } from "react";

import ChatSection from "./ChatSection";
import ChatInput from "./ChatInput";

const ChatWithInput = ({ setUserPrompts, modelEnabled, setModelEnabled }) => {
  const [userText, setUserText] = useState("");
  return (
    <div className="h-screen w-full">
      <ChatSection
        userText={userText}
        setUserText={setUserText}
        modelEnabled={modelEnabled}
        setModelEnabled={setModelEnabled}
      />
      <ChatInput
        setUserPrompts={setUserPrompts}
        userText={userText}
        setUserText={setUserText}
      />
    </div>
  );
};

export default ChatWithInput;
