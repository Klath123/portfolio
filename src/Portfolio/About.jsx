import { ScrollArea } from "@/components/ui/scroll-area";

export default function About() {
  // ─────────────────────────────────────────────
  // CONTENT OBJECTS
  // ─────────────────────────────────────────────

  const about = {
    intro: `Hi, I'm Shubham Verma, an Information Science Engineering student at Dayananda Sagar College of Engineering, a passionate problem solver, and an aspiring full-stack. I love building impactful tech solutions—from scalable backend systems to interactive frontends.`,
  };

  const myJourney = {
    education: `My journey started in Ranchi, where I studied at Delhi Public School (Class 10 – 78%) and St. Francis School (Class 12 – 92%).`,
    jee: `During my JEE preparation at Brothers Academy, I secured a 96 %tile and that drive for constant improvement still defines me today.`,
  };

  const myTechStack = {
    cp: `I actively participate in competitive programming using Java and currently work on improving my rating.`,
    stack: `My technical stack includes Java, Python, JavaScript, React + Vite, Node.js, MongoDB, and fastAPI.`,
  };

  const myProjects = {
    list: `Over time, I've built and contributed to several projects:\n
• Second Serve – a platform helping restaurants donate/sell leftover food to NGOs.\n
• CarbonCred – a blockchain-based carbon credit trading simulator.\n
• Carbon Token Demo – a minimal DApp built with Hardhat & React to learn blockchain fundamentals.`,
  };

  const misc = {
    passion: `I’m passionate about clean architecture, scalable systems, and real-world problem solving. Whether it’s developing authentication flows, connecting smart contracts to frontends, managing complex data, or designing intuitive dashboards—I love bringing ideas to life.`,
    personal: `Outside tech, you’ll find me on a basketball court, listening to music, or brainstorming new project ideas.`,
    dream: `My long-term dream? To become extremely skilled, build impactful products, and achieve financial freedom through tech and innovation.`,
    closing: `I’m constantly learning, building, and growing—and I’m excited for what comes next.`,
  };

  // Combine all objects for rendering
  const sections = [
    { title: "about", data: about },
    { title: "myJourney", data: myJourney },
    { title: "myTechStack", data: myTechStack },
    // { title: "myProjects", data: myProjects },
    // { title: "misc", data: misc },
  ];

  return (
    <div className="h-full w-full bg-[#0f111a] text-gray-300 font-mono flex flex-col border-l border-[#1e1e2e]">

      {/* ───────── MAIN SCROLL AREA ───────── */}
      <ScrollArea className="flex-1">
        <div className="-mt-4 flex">

          {/* ───────── GUTTER / LINE NUMBERS ───────── */}
          <div className="bg-[#0d0f16] text-gray-600 text-right pr-4 py-6 border-r border-[#1e1e2e] select-none">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>

          {/* ───────── CODE AREA ───────── */}
          <div className="p-6 text-[15px] leading-relaxed tracking-wide whitespace-pre-line">

            <span className="text-green-600">// About Me (as JavaScript Objects)</span>
            <br /><br />

            {sections.map((section, index) => (
              <div key={index} className="mb-8">

                {/* object name */}
                <span className="text-blue-400">const</span>{" "}
                <span className="text-cyan-300">{section.title}</span>{" "}
                <span className="text-white">=</span>{" "}
                <span className="text-pink-400">{"{"}</span>
                <br />

                {/* properties */}
                {Object.entries(section.data).map(([key, value], i) => (
                  <div key={i} className="pl-6 mb-4">
                    <span className="text-cyan-100">{key}:</span>{" "}
                    <span className="text-orange-300">`{value}`</span>,
                  </div>
                ))}

                <span className="text-pink-400">{"}"}</span>
                <span className="text-white">{";"}</span>
                <br /><br />

              </div>
            ))}

            <span className="text-green-600">
              // end of file — constantly learning 🚀
            </span>

          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
