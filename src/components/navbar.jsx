// Navbar.jsx
import { X, GitBranch, SplitSquareHorizontal, MoreHorizontal } from "lucide-react";

export default function Navbar({ active, setActive }) {

  const links = [
    { name: "Hero.jsx", id: "hero" },
    { name: "About.jsx", id: "about" },
    { name: "Skills.jsx", id: "skills" },
    { name: "Projects.jsx", id: "projects" },
    { name: "Experience.jsx", id: "experience" },
    { name: "Contact.jsx", id: "contact" },
  ];

  return (
    <div className="-ml-6 -mt-7 -mr-6 bg-[#252526] border-b border-[#1e1e1e] flex items-center justify-between h-10 text-sm text-gray-300 select-none">

      {/* Left Tabs */}
      <div className="flex items-center overflow-x-auto scrollbar-hide">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => setActive(link.id)}
            className={`flex items-center space-x-2 px-4 h-8 border-r border-[#1e1e1e] transition-all ${
              active === link.id
                ? "bg-[#1e1e1e] text-white border-b-2 border-b-[#007acc]"
                : "hover:bg-[#2d2d2d] text-gray-400"
            }`}
          >
            <img
              src="./../../React.png"
              alt="Terminal Icon"
              className="mr-1 w-3.5 h-3.5 object-contain"
            />
            <span className="text-xs font-medium">{link.name}</span>
            <X className="w-3 h-3 opacity-60 hover:opacity-100" />
          </button>
        ))}
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3 bg-[#2d2d2d] border-l border-[#1e1e1e] px-2 py-1 text-gray-400 mr-2">
        <GitBranch className="w-4 h-4 hover:text-white cursor-pointer" />
        <SplitSquareHorizontal className="w-4 h-4 hover:text-white cursor-pointer" />
        <MoreHorizontal className="w-4 h-4 hover:text-white cursor-pointer" />
      </div>
    </div>
  );
}
