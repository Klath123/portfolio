import { ScrollArea } from "@/components/ui/scroll-area";

export default function Experience() {
  // ─────────────────────────────────────────────
  // EXPERIENCE OBJECT (Category → Items)
  // ─────────────────────────────────────────────

  const experience = {
    hackathonWins: [
      "🏆 Udaya 1.0 – DSCE (Organized by CS Design): Winner for building an innovative full-stack solution under time pressure.",
      "🏆 CodeOfHonour 2.0 – PES University: Winner with a strong, scalable project delivered with clean execution.",
    ],

    activities: [
      "👨‍💻 Tech Club Member — Genesis (DSCE)",
      "Organizing department-level events",
      "Helping juniors with DSA + development",
      // "Building internal tools for the club",
      "Collaborating on projects and learning sessions",
      "Actively participated in CTF, CP competitions and hackathons.",
    ],

    competitiveProgramming: [
      "Codeforces Rating: 980",
      "Codechef Rating: 1404",
      "Languages: Java",
      "Regular practice of advanced DSA, greedy, DP, graphs, recursion, etc.",
      "Active on Codeforces, Codechef",
    ],

    achievements: [
      "🏆 Winner of Udaya 1.0 Hackathon – DSCE",
      "🏆 Winner of CodeOfHonour 2.0 – PES University",
      "6th Place - PhaseShift CTF at BMS College of Engineering",
      "Top 6 Finalist - void-v1 at VIT Chennai",
      "🎓 96 Percentile in JEE Mains",
      "👨‍💻 Multiple major projects across web and other domains",
      // "🌐 Consistent open-source contributor on GitHub",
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

            <span className="text-green-600">// Experience / Work / Roles</span>
            <br /><br />

            {/* Object Header */}
            <span className="text-blue-400">const</span>{" "}
            <span className="text-cyan-300">experience</span>{" "}
            <span className="text-white">=</span>{" "}
            <span className="text-pink-400">{"{"}</span>
            <br />

            {/* ───────── MAPPED SECTIONS ───────── */}
            {Object.entries(experience).map(([category, items], index) => (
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
            <span className="text-green-600">// end of experience section 🚀</span>

          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
