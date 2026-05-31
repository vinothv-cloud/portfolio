"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={title}
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      {/* Sticky blurred heading on mobile, hidden on desktop */}
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-bg/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:bg-transparent lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
          {title}
        </h2>
      </div>

      {/* Desktop section heading with accent line */}
      <h2 className="mb-8 hidden items-center text-xs font-semibold uppercase tracking-[0.18em] text-ink lg:flex">
        <span className="mr-4 h-px w-8 bg-ink" aria-hidden="true" />
        {title}
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
}
