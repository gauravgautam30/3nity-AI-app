"use client";
import Image from "next/image";
import React, { useState } from "react";
import ChangeTheme from "./ChangeTheme";
import {
  Search,
  PlusIcon,
  Settings,
  PanelLeftClose,
  MessageSquare,
} from "lucide-react";
import { Progress } from "./ui/progress";

const Sidebar = ({ userPrompts = [] }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={`h-screen shadow-lg flex flex-col transition-all duration-300 
      ${isOpen ? "w-[280px]" : "w-[80px]"} overflow-hidden`}
    >
      {/* Logo Section */}
      <div className="flex items-center p-3">
        <Image src="/logo.png" width={40} height={40} alt="logo-image" />
        {isOpen && (
          <div className="flex flex-col text-sm ml-2">
            <span className="text-lg font-bold">Nexa AI</span>
            <span className="text-xs text-gray-400">by Gaurav Gautam</span>
          </div>
        )}
      </div>

      {/* New Chat + Controls */}
      <div className="border-b border-gray-300 pb-3 w-full">
        <div className="flex items-center gap-2 mt-2 p-2">
          {isOpen && (
            <button className="flex-1 px-4 py-2 bg-black rounded-lg text-white text-sm font-medium hover:opacity-80">
              + New Chat
            </button>
          )}
          <ChangeTheme />
          <Search className="w-5 h-5 text-gray-700 cursor-pointer rounded-lg hover:text-black" />
        </div>
      </div>

      {/* Projects & Chats */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-2">
        <div className="flex items-center justify-between text-gray-600 mt-3">
          <button className="text-sm font-medium">
            {isOpen && "Projects"}
          </button>
          <PlusIcon className="w-5 h-5 cursor-pointer rounded-lg hover:text-black" />
        </div>

        <div className="flex items-center mt-3 text-gray-600">
          <MessageSquare className="w-5 h-5 mr-2" />
          {isOpen && <span className="text-sm font-medium">Chats</span>}
        </div>

        <div className="mt-2 flex flex-col gap-2">
          {userPrompts.length > 0 ? (
            userPrompts.map((prompt, index) => (
              <span
                key={index}
                className="text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-200 cursor-pointer truncate"
                title={prompt}
              >
                {prompt}
              </span>
            ))
          ) : (
            <span className="text-xs text-gray-400 px-3 py-2">
              {isOpen ? "No chats yet..." : ""}
            </span>
          )}
        </div>
      </div>

      {/* Plan Section */}
      {isOpen && (
        <div className="p-4 border-t border-gray-300">
          <div className="flex flex-col text-sm text-gray-700 dark:text-white gap-1">
            <span className="font-bold">Free Plan</span>
            <span>1 / 3 messages used</span>
            <Progress value={33} className="h-2 mt-2" />
          </div>
          <button className="w-full mt-3 cursor-pointer bg-white dark:bg-gray-800 p-2 border border-gray-300 rounded-lg text-center text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700">
            Upgrade Plan
          </button>
        </div>
      )}

      {/* Footer Icons */}
      <div className="flex justify-between items-center border-t border-gray-300 p-2">
        <Settings className="w-5 h-5 cursor-pointer rounded-lg hover:text-black" />
        <PanelLeftClose
          onClick={() => setIsOpen(!isOpen)}
          className="w-5 h-5 cursor-pointer rounded-lg hover:text-black"
        />
      </div>
    </div>
  );
};

export default Sidebar;
