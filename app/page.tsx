"use client";

import { useMemo } from "react";
import LeftPanel from "@/components/LeftPanel";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
import Awards from "@/components/sections/Awards";
import Experience from "@/components/sections/Experience";
import { navItems, personal } from "@/lib/data";
import { useActiveSection } from "@/lib/useActiveSection";

export default function Home() {
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  return (
    <div className="relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0">
      {/* Giant ghosted watermark — Apple-style background type */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-24 z-0 select-none lg:top-32"
      >
        <span className="watermark block text-[20vw] font-extrabold lg:text-[12vw]">
          Data
        </span>
        <span className="watermark block text-[20vw] font-extrabold lg:text-[12vw]">
          Engineer
        </span>
      </div>

      <div className="relative z-10 lg:flex lg:justify-between lg:gap-4">
        <LeftPanel activeId={activeId} />

        <main className="pt-16 lg:w-[52%] lg:py-24" id="content">
          <About />
          <Education />
          <Certifications />
          <Awards />
          <Experience />

          <footer className="max-w-md pb-16 text-sm text-slate">
            <p>
              Designed &amp; built by {personal.name}. Built with Next.js,
              Tailwind CSS, and Framer Motion.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
