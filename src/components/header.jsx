// Header.jsx
import { useState } from "react";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  return (
    <header className="w-full bg-[#2d2d2d] text-gray-300 flex items-center justify-between px-3 py-1 border-b border-[#1a1a1a]">
      {/* Left section: Logo + Menus */}
      <div className="flex items-center space-x-3">
        <img
          src="./../../vscode.png"
          alt="VSCode Logo"
          className="w-5 h-5 object-contain"
        />
        <div className="flex space-x-4 text-sm font-medium">
          {["File", "Edit", "Selection", "View", "Go", "..."].map((item) => (
            <button
              key={item}
              className="hover:text-white hover:cursor-pointer transition-colors duration-150"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Center: Search bar */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center bg-[#1e1e1e] px-3 py-1.5 rounded-md w-[350px] text-sm">
            <FaSearch className="text-gray-400 mr-2" />
            <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search or type a command"
            className="bg-transparent outline-none w-full placeholder-gray-500 text-gray-200"
            />
        </div>
        <div className="flex items-center">
            <img
                src="./../../githubcopilot.png"
                alt="GitHub Copilot Logo"
                className="w-5 h-5 object-contain"
            />
        </div>
      </div>
      {/* Right section: Profile + Window buttons */}
      <div className="flex items-center space-x-3">
        <FaUserCircle className="text-xl text-gray-400 hover:text-white cursor-pointer" />

        <div className="flex items-center space-x-1 text-gray-400 text-sm">
          <button className="hover:text-white px-1">🗕</button>
          <button className="hover:text-white px-1">🗖</button>
          <button onClick={() => {navigate('/')}} className="hover:text-red-500 px-1">✕</button>
        </div>
      </div>
    </header>
  );
}
