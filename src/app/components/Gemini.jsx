import Image from "next/image";
import { Switch } from "./ui/switch";
import { UserIcon, Fan } from "lucide-react";

const Gemini = ({ modelEnabled, setModelEnabled }) => {
  console.log("modelEnabled: ", modelEnabled);
  return (
    <div
      className={`border-x border-amber-500 shadow-lg transition-all duration-300
        ${modelEnabled.gemini ? "w-1/3" : "w-[50px]"} 
        bg-white dark:bg-gray-900`}
    >
      <div
        className={`${
          modelEnabled.gemini ? "flex" : ""
        } items-center gap-3 border-b pb-3 px-4 py-3 rounded-t-2xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800`}
      >
        {/* Logo */}
        <Image
          src="/gemini.png"
          height={40}
          width={40}
          alt={`Gemini logo`}
          className="rounded-lg"
        />

        {/* Model Name */}
        {modelEnabled.gemini && (
          <span className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            Gemini AI
          </span>
        )}

        <div className="ml-auto">
          <Switch
            checked={modelEnabled.gemini}
            onCheckedChange={(checked) =>
              setModelEnabled((prev) => ({ ...prev, gemini: checked }))
            }
          />
        </div>
      </div>

      {modelEnabled.gemini && (
        <div className="flex items-center justify-start">
          <div className="p-4">
            <UserIcon className="w-7 h-7 rounded-full text-white flex items-center justify-center bg-black" />
          </div>
          <span className="text-sm">what is javascript ?</span>
        </div>
      )}

      {modelEnabled.gemini && (
        <div className="flex items-start justify-start">
          <div className="p-4">
            <Fan className="w-7 h-7 rounded-full text-white flex items-center justify-center bg-blue-600 p-1" />
          </div>
          <span className="text-sm">
            JavaScript is a programming language that is commonly used to create
            interactive effects within web browsers. It is a versatile language
            that can be used for both client-side and server-side development.
          </span>
        </div>
      )}
    </div>
  );
};

export default Gemini;
