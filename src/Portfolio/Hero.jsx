import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  // ─────────────────────────────────────────────
  // CONTENT OBJECT
  // ─────────────────────────────────────────────
  const navigate = useNavigate();
  const hero = {
    title: `Hi, I'm Shubham Verma 👋`,
    subtitle: `Software Developer • Competitive Programmer`,
    tagline: `I build scalable digital products, explore other tech related ecosystems, and solve complex problems through code.
Currently diving deep into full-stack development, and Competitive Programming.`,
    punchline: `solve problems, create solutions.`,
  };

  return (
    <div className="h-full w-full bg-[#0f111a] text-gray-300 font-mono flex flex-col border-l border-[#1e1e2e]">

      {/* ───────── MAIN SCROLL AREA ───────── */}
      <ScrollArea className="flex-1">
        <div className="-mt-4 flex">

          {/* ───────── GUTTER / LINE NUMBERS ───────── */}
          <div className="bg-[#0d0f16] text-gray-600 text-right pr-4 py-6 border-r border-[#1e1e2e] select-none">
            {Array.from({ length: 25 }).map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>

          {/* ───────── CODE AREA ───────── */}
          <div className="p-6 text-[15px] leading-relaxed tracking-wide whitespace-pre-line">

            <span className="text-green-600">// Hero Section</span>
            <br /><br />

            {/* object name */}
            <span className="text-blue-400">const</span>{" "}
            <span className="text-cyan-300">hero</span>{" "}
            <span className="text-white">=</span>{" "}
            <span className="text-pink-400">{"{"}</span>
            <br />

            {/* PROPERTIES */}
            <div className="pl-6 mb-4">
              <span className="text-cyan-100">title:</span>{" "}
              <span className="text-orange-300">`{hero.title}`</span>,
            </div>

            <div className="pl-6 mb-4">
              <span className="text-cyan-100">subtitle:</span>{" "}
              <span className="text-orange-300">`{hero.subtitle}`</span>,
            </div>

            <div className="pl-6 mb-4">
              <span className="text-cyan-100">tagline:</span>{" "}
              <span className="text-orange-300">`{hero.tagline}`</span>,
            </div>

            <div className="pl-6 mb-4">
              <span className="text-cyan-100">punchline:</span>{" "}
              <span className="text-orange-300">`{hero.punchline}`</span>,
            </div>

            <span className="text-pink-400">{"}"}</span>
            <span className="text-white">{";"}</span>

            <br /><br />

            {/* ───────── BUTTONS SECTION ───────── */}
            <span className="text-green-600">// actions</span>
            <br /><br />

            <div className="pl-6 flex gap-4 flex-wrap">

              <Button
                variant="outline"
                className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
              >
                <a 
                  href="https://github.com/swaraj-shubh" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  View Projects
                </a>
              </Button>

              <Button
                variant="outline"
                className="border-pink-400 text-pink-400 hover:bg-pink-400/10"
                onClick={() => window.open('/resume', '_blank')}
              >
                Resume
              </Button>

            </div>

            <br /><br />

            <span className="text-green-600">
              // end of hero section — welcome to my portfolio 🚀
            </span>

          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
