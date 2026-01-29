// Sidebar.jsx
import { useState } from "react";
import { ChevronRight, ChevronDown, FileCode } from "lucide-react";

export default function Sidebar({ active, setActive }) {
  const [isOpen, setIsOpen] = useState(true);
  const [openOutline, setOpenOutline] = useState(false);
  const [openTimeline, setOpenTimeline] = useState(false);

  // Files map exactly to your tabs
  const links = [
    { name: "Hero.jsx", id: "hero" },
    { name: "About.jsx", id: "about" },
    { name: "Skills.jsx", id: "skills" },
    { name: "Projects.jsx", id: "projects" },
    { name: "Experience.jsx", id: "experience" },
    { name: "Contact.jsx", id: "contact" },
  ];

  return (
    <aside className="w-43 bg-[#252526] text-gray-300 flex flex-col border-r border-[#1e1e1e] select-none">

      {/* Explorer Header */}
      <div className="px-3 py-2 text-xs font-semibold text-gray-400">
        EXPLORER
      </div>

      {/* Folder Section */}
      <div className="px-2 py-2 text-sm">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center w-full text-gray-300 hover:text-white transition-all"
        >
          {isOpen ? (
            <ChevronDown className="w-4 h-4 mr-1" />
          ) : (
            <ChevronRight className="w-4 h-4 mr-1" />
          )}
          <span className="text-xs text-gray-200">ME</span>
        </button>

        {isOpen && (
          <div className="ml-5 mt-1 border-l border-[#333]">

            {/* File List */}
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => setActive(link.id)}
                className={`flex items-center px-2 py-1.5 w-full text-left cursor-pointer ${
                  active === link.id
                    ? "bg-[#094771] text-white"
                    : "hover:bg-[#2a2d2e]"
                }`}
              >
                <img
                    src="./../../React.png"
                    alt="Terminal Icon"
                    className="mr-1 w-3.5 h-3.5 object-contain"
                />
                {link.name}
              </button>
            ))}

            {/* Extra folder */}
            <details className="ml-2 mt-1">
              <summary className="cursor-pointer hover:text-white">
                shubham
              </summary>
            </details>

          </div>
        )}
      </div>

      {/* Bottom sections */}
      <div className="mt-auto border-t border-[#1e1e1e] text-xs text-gray-400 py-2 px-3">

        {/* Outline */}
        <button
          onClick={() => setOpenOutline(!openOutline)}
          className="flex items-center w-full hover:text-white transition-colors"
        >
          {openOutline ? (
            <ChevronDown className="w-3.5 h-3.5 mr-1" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 mr-1" />
          )}
          <span className="uppercase tracking-wide">Outline</span>
        </button>

        {openOutline && (
          <div className="ml-5 mt-1 text-gray-500 space-y-1">
            <p>- Components</p>
            <p>- Styles</p>
            <p>- Utils</p>
          </div>
        )}

        {/* Timeline */}
        <button
          onClick={() => setOpenTimeline(!openTimeline)}
          className="flex items-center w-full mt-2 hover:text-white transition-colors"
        >
          {openTimeline ? (
            <ChevronDown className="w-3.5 h-3.5 mr-1" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 mr-1" />
          )}
          <span className="uppercase tracking-wide">Timeline</span>
        </button>

        {openTimeline && (
          <div className="ml-5 mt-1 text-gray-500 space-y-1">
            <p>- File created</p>
            <p>- Last modified</p>
          </div>
        )}

      </div>
    </aside>
  );
}
