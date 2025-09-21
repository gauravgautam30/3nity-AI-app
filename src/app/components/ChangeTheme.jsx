"use client";
import React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const ChangeTheme = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      {theme === "light" ? (
        <Moon className="cursor-pointer" onClick={() => setTheme("dark")} />
      ) : (
        <Sun className="cursor-pointer" onClick={() => setTheme("light")} />
      )}
    </div>
  );
};

export default ChangeTheme;
