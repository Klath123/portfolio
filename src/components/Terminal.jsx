// Terminal.jsx
import { Plus, ChevronsDownUp, MoreHorizontal, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

export default function Terminal() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  // Auto-focus the hidden input when clicking terminal
  const focusInput = () => inputRef.current?.focus();

  // 🔥 AUTO-SCROLL FIX (ONLY THIS WAS ADDED)
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history, input]);
  // --------------------------------------------------

  // Handle ENTER key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const cmd = input.trim();

      // Add command to history
      setHistory((prev) => [...prev, { type: "cmd", value: cmd }]);

      // Run command
      runCommand(cmd);

      // Clear input
      setInput("");
    }
  };

  // Command handler
  const runCommand = (cmd) => {
    if (cmd === "npm run dev") {
      setHistory((prev) => [
        ...prev,
        { type: "out", value: "> Starting Vite dev server..." },
      ]);
      setTimeout(() => navigate("/home"), 500);
      return;
    }

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    setHistory((prev) => [
      ...prev,
      { type: "out", value: `command not found: ${cmd}` },
    ]);
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#1e1e1e] text-gray-200 overflow-hidden">
      {/* TOP BAR */}
      <div className="flex items-center border-b border-[#333] bg-[#1e1e1e] text-xs select-none">
        {["PROBLEMS", "OUTPUT", "DEBUG CONSOLE", "TERMINAL", "PORTS"].map(
          (item) => (
            <div
              key={item}
              className={`px-4 py-2 cursor-pointer ${
                item === "TERMINAL"
                  ? "border-b-2 border-[#007acc] text-white"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {item}
            </div>
          )
        )}

        <div className="ml-auto flex items-center space-x-3 px-3 text-gray-400">
          <Plus className="w-4 h-4 hover:text-white cursor-pointer" />
          <ChevronsDownUp className="w-4 h-4 hover:text-white cursor-pointer" />
          <MoreHorizontal className="w-4 h-4 hover:text-white cursor-pointer" />
          <X className="w-4 h-4 hover:text-red-500 cursor-pointer" />
        </div>
      </div>

      {/* TERMINAL BODY */}
        <div className="flex flex-1 h-0">
            {/* LEFT — TERMINAL SCREEN */}
            <div className="flex-1 flex">
            <div
                className="flex-1 relative bg-[#1e1e1e] max-h-[24.8vh] overflow-y-auto text-[#c5c5c5] p-2 font-mono text-sm"
                ref={terminalRef}
                onClick={focusInput}
            >
                <input
                ref={inputRef}
                type="text"
                autoFocus
                className="absolute opacity-0 pointer-events-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                />



                {/* Command history */}
                {history.map((item, i) => (
                <div key={i}>
                    {item.type === "cmd" && (
                    <div>
                        <span className="text-green-400">┌──(</span>
                        <span className="text-blue-400">kali㉿shubham</span>
                        <span className="text-green-400">)-[</span>
                        <span className="text-white">~/Desktop/myPortfolio</span>
                        <span className="text-green-400">]</span>
                        <br />
                        <span className="text-green-400">└─</span>
                        <span className="text-blue-400">$ </span>
                        <span className="text-white">{item.value}</span>
                    </div>
                    )}

                    {item.type === "out" && (
                    <div className="text-gray-400 ml-4">{item.value}</div>
                    )}
                </div>
                ))}

                {/* Current prompt */}
                <div>
                <span className="text-green-400">┌──(</span>
                <span className="text-blue-400">kali㉿shubham</span>
                <span className="text-green-400">)-[</span>
                <span className="text-white">~/Desktop/myPortfolio</span>
                <span className="text-green-400">]</span>
                <br />
                <span className="text-green-400">└─</span>
                <span className="text-blue-400">$ </span>
                <span className="text-white">{input}</span>
                <span className="cursor-blink">▌</span>
                                {/* 🔥 Blinking hint text */}
                <div className="text-gray-500 mb-2">
                    <span className="text-green-400 cursor-blink">
                        ... type 'npm run dev' to launch portfolio
                    </span>
                </div>
                </div>
            </div>
            </div>


            {/* RIGHT PANEL - Now properly positioned to the rightmost */}
            <div className="w-40 bg-[#1e1e1e] border-l border-[#333] text-xs flex-shrink-0">
                <div className="flex flex-col h-full">
                <div className="flex px-3 py-2 text-gray-300 cursor-pointer hover:bg-[#2d2d2d]">
                    <img
                    src="./../../terminal-icon2.png"
                    alt="Terminal Icon"
                    className="mr-2 w-4 h-4 object-contain border border-white rounded-sm"
                    />
                    <span>zsh</span>
                </div>
                <div className="flex px-3 py-2 bg-[#37373d] text-gray-300 cursor-pointer hover:bg-[#2d2d2d] border-b border-[#333]">
                    <img
                    src="./../../terminal-icon2.png"
                    alt="Terminal Icon"
                    className="mr-2 w-4 h-4 object-contain border border-white rounded-sm"
                    />
                    <span>npm frontend</span>
                </div>
                <div className="flex px-3 py-2 text-gray-300 cursor-pointer hover:bg-[#2d2d2d]">
                    <img
                    src="./../../terminal-icon2.png"
                    alt="Terminal Icon"
                    className="mr-2 w-4 h-4 object-contain border border-white rounded-sm"
                    />
                    <span>npm backend</span>
                </div>
                </div>
            </div>
        </div>

      <style>{`
        .cursor-blink {
            animation: cursorBlink 1.5s steps(2, start) infinite;
        }
        @keyframes cursorBlink {
            to { visibility: hidden; }
        }
        @keyframes blink {
            0% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.2; transform: scale(0.9); }
            100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
