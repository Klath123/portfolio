import { ScrollArea } from "@/components/ui/scroll-area";

export default function Skills() {
  // ─────────────────────────────────────────────
  // SKILLS OBJECT (Category → Items)
  // ─────────────────────────────────────────────

  const skills = {
    languages: [
      "Java (Competitive Programming)",
      "JavaScript, TypeScript",
      "Python"
    ],

    frontend: [
      "React + Vite",
      "Tailwind CSS",
      "ShadCN UI",
    ],

    backend: [
      "Node.js + Express",
      "MongoDB",
      "Firebase Auth",
      "jwt tokens",
      "REST APIs",
      "FastAPI (Learning)",
    ],

    tools: [
      "Git & GitHub",
      "VS Code",
      "Postman",
      // "Chrome DevTools",
    ],

    other: [
      "Data Structures & Algorithms",
      "Problem Solving",
      "UI/UX understanding",
    ],
  };

  return (
    <div className="h-full w-full bg-[#0f111a] text-gray-300 font-mono flex flex-col border-l border-[#1e1e2e]">

      {/* ───────── MAIN SCROLL AREA ───────── */}
      <ScrollArea className="flex-1">
        <div className="-mt-4 flex">

          {/* ───────── LINE NUMBERS ───────── */}
          <div className="bg-[#0d0f16] text-gray-600 text-right pr-4 py-6 border-r border-[#1e1e2e] select-none">
            {Array.from({ length: 45 }).map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>

          {/* ───────── CODE AREA ───────── */}
          <div className="p-6 text-[15px] leading-relaxed tracking-wide whitespace-pre-line">

            <span className="text-green-600">// Skills / Tech Stack</span>
            <br /><br />

            {/* JS Object Header */}
            <span className="text-blue-400">const</span>{" "}
            <span className="text-cyan-300">skills</span>{" "}
            <span className="text-white">=</span>{" "}
            <span className="text-pink-400">{"{"}</span>
            <br />

            {/* ───────── MAPPED SECTIONS ───────── */}
            {Object.entries(skills).map(([category, items], index) => (
              <div key={index} className="pl-6 mb-4">

                {/* category name */}
                <span className="text-cyan-100">{category}:</span>{" "}
                <span className="text-white">[</span>
                <br />

                {/* items */}
                {items.map((item, i) => (
                  <div key={i} className="pl-6">
                    <span className="text-orange-300">`{item}`</span>,
                  </div>
                ))}

                <span className="text-white">],</span>
                <br />
              </div>
            ))}

            <span className="text-pink-400">{"}"}</span>
            <span className="text-white">{";"}</span>

            <br /><br />

            <span className="text-green-600">// end of skills section 🚀</span>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
