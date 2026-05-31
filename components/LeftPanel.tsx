"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { navItems, personal } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

interface LeftPanelProps {
  activeId: string;
}

export default function LeftPanel({ activeId }: LeftPanelProps) {
  return (
    <header className="no-scrollbar lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[45%] lg:flex-col lg:justify-center lg:overflow-y-auto lg:py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div>
          <h1 className="text-5xl font-extrabold leading-[0.95] tracking-tightest text-ink sm:text-6xl">
            <Link href="/">{personal.name}</Link>
          </h1>
          <h2 className="mt-4 text-lg font-medium tracking-tight text-graphite sm:text-xl">
            {personal.title}
          </h2>
          <p className="mt-5 max-w-xs leading-relaxed text-slate">
            <span className="mb-1 block text-base font-semibold text-ink">
              {personal.welcome}
            </span>
            {personal.tagline}
          </p>
        </div>

        {/* Social icons — neumorphic round buttons */}
        <ul
          className="ml-1 mt-8 flex shrink-0 items-center gap-4"
          aria-label="Social media"
        >
          <li>
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-graphite shadow-pill transition-all duration-200 hover:text-ink hover:shadow-pill-hover"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-graphite shadow-pill transition-all duration-200 hover:text-ink hover:shadow-pill-hover"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </li>
        </ul>

        {/* Desktop nav */}
        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-10 w-max">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center py-2.5"
                  >
                    <span
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? "w-16 bg-ink"
                          : "w-8 bg-slate-light group-hover:w-16 group-hover:bg-ink"
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                        isActive
                          ? "text-ink"
                          : "text-slate group-hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Resume button — neumorphic pill */}
        <div className="mt-16">
          <Link
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center rounded-full bg-surface px-7 py-3.5 text-sm font-semibold text-ink shadow-pill transition-all duration-200 hover:shadow-pill-hover focus-visible:shadow-pill-hover"
          >
            View Full Resume
            <svg
              className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
