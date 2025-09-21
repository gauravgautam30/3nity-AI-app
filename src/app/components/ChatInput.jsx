"use client";
import React, { useState } from "react";
import { Send } from "lucide-react";

const ChatInput = ({ setUserPrompts, userText, setUserText }) => {
  const handleSendPrompt = () => {
    console.log("User Prompt:", userText);
    setUserPrompts((prev) => [...prev, userText]);
    setUserText("");
  };
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-3xl">
      <div className="flex items-center border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-2xl px-4 py-2 shadow-md">
        {/* Input field */}
        <input
          type="text"
          value={userText}
          placeholder="Ask me anything..."
          onChange={(e) => setUserText(e.target.value)}
          className="flex-1 p-2 bg-transparent outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400"
        />

        {/* Send button */}
        {userText.length !== 0 && (
          <button
            onClick={handleSendPrompt}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <Send className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ChatInput;
