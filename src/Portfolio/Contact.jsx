import { ScrollArea } from "@/components/ui/scroll-area";

export default function Contact() {
  // ─────────────────────────────────────────────
  // CONTACT INFO OBJECT
  // ─────────────────────────────────────────────

  const info = {
    insta: "https://www.instagram.com/_shubh_.am",
    linkedIn: "https://www.linkedin.com/in/shubham-verma-a7804323a/",
    github: "https://github.com/swaraj-shubh",
    codeforce: "https://codeforces.com/profile/swaraj0",
    codechef: "https://www.codechef.com/users/swaraj0",
    email: "mailto:shubhh.ab@gmail.com",
  };

  return (
    <div className="h-full w-full bg-[#0f111a] text-gray-300 font-mono flex flex-col border-l border-[#1e1e2e]">

      {/* ───────── MAIN SCROLL AREA ───────── */}
      <ScrollArea className="flex-1">
        <div className="-mt-4 flex">

          {/* ───────── LINE NUMBERS ───────── */}
          <div className="bg-[#0d0f16] text-gray-600 text-right pr-4 py-6 border-r border-[#1e1e2e] select-none">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>

          {/* ───────── CODE AREA ───────── */}
          <div className="p-6 text-[15px] leading-relaxed tracking-wide whitespace-pre-line">

            <span className="text-green-600">// Contact & Socials</span>
            <br /><br />

            {/* Object Header */}
            <span className="text-blue-400">const</span>{" "}
            <span className="text-cyan-300">info</span>{" "}
            <span className="text-white">=</span>{" "}
            <span className="text-pink-400">{"{"}</span>
            <br />

            {/* Mapped Social Links */}
            {Object.entries(info).map(([key, value], index) => (
              <div key={index} className="pl-6 mb-3">
                <span className="text-cyan-100">{key}:</span>{" "}
                <span className="text-orange-300">`{value}`</span>,
              </div>
            ))}

            <span className="text-pink-400">{"}"}</span>
            <span className="text-white">{";"}</span>

            <br /><br />
            <span className="text-green-600">// end of contact section 📬</span>

          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
