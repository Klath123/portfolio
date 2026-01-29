import { ScrollArea } from "@/components/ui/scroll-area";

export default function Projects() {
  // ─────────────────────────────────────────────
  // PROJECTS OBJECT
  // ─────────────────────────────────────────────

  const projects = [
    {
      emoji: "🧠",
      title: "Achievement Hub – Hackathon Achievement Management Platform",
      description:
        "Developed responsive dashboards with AI-verification and real-time data tracking for competitive programming performance.",
      tech: "React, Tailwind CSS, FastAPI, MongoDB",
      features: [
        "Led frontend development with role-based dashboards (Student, Recruiter, Admin)",
        "Built reusable UI components for certificate upload and AI verification",
        "Implemented real-time competitive programming stats visualization",
      ],
      role: "Frontend Developer",
      github: "https://github.com/swaraj-shubh/AchieveHub",
    },

    {
      emoji: "📄",
      title: "AI Answer Sheet Evaluator – Multi-Agent Evaluation System",
      description:
        "Built a frontend for AI-powered answer sheet evaluation using multi-agent workflow and real-time analytics.",
      tech: "React, Tailwind CSS, FastAPI, MongoDB",
      features: [
        "Developed frontend for AI evaluation pipeline with agent-based workflow",
        "Interactive UI for teachers to upload exams & analyze AI-generated results",
        "Animated agent playground showcasing OCR, scoring, and analytics",
      ],
      role: "Frontend Developer",
      github: "https://github.com/swaraj-shubh/void",
    },

    {
      emoji: "📓",
      title: "Notebook – Full-Stack Note Organization App",
      description:
        "Full-stack FastAPI-based app featuring real-time validation and nested MongoDB CRUD architecture.",
      tech: "FastAPI, React, MongoDB, Docker",
      features: [
        "Embedded document architecture for note management",
        "FastAPI backend with nested models & validation",
        "Responsive React UI with live form validation",
      ],
      role: "Full-stack Developer",
      github: "https://github.com/swaraj-shubh/notebook",
    },

    {
      emoji: "🍽️",
      title: "SecondServe – Restaurant Food Redistribution Platform",
      description:
        "Hackathon platform connecting restaurants with NGOs to donate or sell surplus food using role-based login and geolocation tracking.",
      tech: "MERN Stack, JWT Auth, Cloudinary, Geolocation API",
      features: [
        "Secure role-based login for NGOs and restaurants",
        "Node.js + Express backend with JWT authentication",
        "Interactive React UI with live food listings and maps",
        "Cloudinary storage for image-based food listings",
      ],
      role: "Full-stack Developer",
      github: "https://github.com/swaraj-shubh/miniproject",
    },

    {
      emoji: "🌍",
      title: "CarbonCred – Carbon Credit Trading Platform (Blockchain)",
      description:
        "Blockchain-enabled marketplace for carbon emission tracking, token allocation, and simulated on-chain trading.",
      tech: "React, ShadCN/UI, MongoDB, Solidity (Planned)",
      features: [
        "Company registration & credit allocation based on size",
        "Emission tracking with database-based token burn system",
        "Roadmap for full smart contract integration soon",
      ],
      role: "Full-stack Developer",
      github: "https://github.com/swaraj-shubh/carbon-cred",
    },
  ];


  return (
    <div className="h-full w-full bg-[#0f111a] text-gray-300 font-mono flex flex-col border-l border-[#1e1e2e]">

      {/* ───────── MAIN SCROLL AREA ───────── */}
      <ScrollArea className="flex-1">
        <div className="-mt-4 flex">

          {/* ───────── LINE NUMBERS ───────── */}
          <div className="bg-[#0d0f16] text-gray-600 text-right pr-4 py-6 border-r border-[#1e1e2e] select-none">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>

          {/* ───────── CODE AREA ───────── */}
          <div className="p-6 text-[15px] leading-relaxed tracking-wide whitespace-pre-line">

            <span className="text-green-600">// Portfolio Projects</span>
            <br /><br />

            {/* JS Array Header */}
            <span className="text-blue-400">const</span>{" "}
            <span className="text-cyan-300">projects</span>{" "}
            <span className="text-white">=</span>{" "}
            <span className="text-pink-400">[</span>
            <br />

            {/* MAPPING OVER PROJECTS */}
            {projects.map((proj, index) => (
              <div key={index} className="pl-6 mb-8">

                <span className="text-white">{"{"}</span>
                <br />

                {/* PROJECT PROPERTIES */}
                <div className="pl-6">

                  <span className="text-cyan-100">emoji:</span>{" "}
                  <span className="text-orange-300">`{proj.emoji}`</span>,
                  <br />

                  <span className="text-cyan-100">title:</span>{" "}
                  <span className="text-orange-300">`{proj.title}`</span>,
                  <br />

                  <span className="text-cyan-100">description:</span>{" "}
                  <span className="text-orange-300">`{proj.description}`</span>,
                  <br />

                  <span className="text-cyan-100">tech:</span>{" "}
                  <span className="text-orange-300">`{proj.tech}`</span>,
                  <br />

                  <span className="text-cyan-100">features:</span>{" "}
                  <span className="text-white">[</span>
                  <br />

                  {/* FEATURES LIST */}
                  {proj.features.map((f, i) => (
                    <div key={i} className="pl-6">
                      <span className="text-orange-300">`{f}`</span>,
                    </div>
                  ))}

                  <span className="text-white">],</span>
                  <br />

                  <span className="text-cyan-100">role:</span>{" "}
                  <span className="text-orange-300">`{proj.role}`</span>,
                  <br />

                  <span className="text-cyan-100">github:</span>{" "}
                  <span className="text-orange-300">`{proj.github}`</span>,
                  <br />

                </div>

                <span className="text-white">{"},"}</span>
                <br />
              </div>
            ))}

            <span className="text-pink-400">]</span>
            <span className="text-white">{";"}</span>

            <br /><br />
            <span className="text-green-600">// end of projects 🚀</span>

          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
