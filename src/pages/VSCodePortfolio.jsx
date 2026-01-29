import { useState } from "react";

import Header from "@/components/header";
import Navbar from "@/components/navbar";
import Sidebar from "@/components/Sidebar";

import Hero from "@/Portfolio/Hero";
import About from "@/Portfolio/About";
import Skills from "@/Portfolio/Skill";
import Projects from "@/Portfolio/Project";
import Experience from "@/Portfolio/Experience";
import Contact from "@/Portfolio/Contact";
import Terminal from "@/components/Terminal";

export default function VSCodePortfolio() {
  const [active, setActive] = useState("hero");

  return (
    <div className="flex flex-col h-screen bg-[#1e1e1e] text-gray-200">
      <Header />

      <div className="flex flex-1 overflow-hidden">

        {/* ← FIX HERE */}
        <Sidebar active={active} setActive={setActive} />

        <main className="flex-1 p-6 bg-[#1e1e1e] overflow-y-auto border-l border-[#1a1a1a]">

          {/* Tabs/Navbar */}
          <Navbar active={active} setActive={setActive} />

          <div className="-ml-6 -mr-6 max-h-[59vh] overflow-y-auto">

            {active === "hero" && <Hero />}
            {active === "about" && <About />}
            {active === "skills" && <Skills />}
            {active === "projects" && <Projects />}
            {active === "experience" && <Experience />}
            {active === "contact" && <Contact />}

          </div>
          {/* TERMINAL SECTION */}
          <div className="-ml-6 -mr-6 -mb-4">
            <Terminal />
          </div>

        </main>
      </div>
    </div>
  );
}
