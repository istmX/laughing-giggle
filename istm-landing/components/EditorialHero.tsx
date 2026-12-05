"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  IconBrandGithub,
  IconBrandNpm,
  IconBook,
  IconBrandTypescript,
  IconBrandNodejs,
  IconDatabase,
  IconBrandDocker,
  IconCloud,
  IconBrandPython,
  IconFlask,
  IconGitBranch,
} from "@tabler/icons-react";
import {
  TitleScribbleUnderline,
  HighlightedPhrase,
  HighlightedLink,
} from "@/components/EditorialMarks";
import { HandDrawnBadge } from "@/components/hand-drawn-badge";

const INLINE_STACK = [
  { label: "TypeScript", Icon: IconBrandTypescript },
  { label: "Node.js", Icon: IconBrandNodejs },
  { label: "PostgreSQL", Icon: IconDatabase },
  { label: "Docker", Icon: IconBrandDocker },
  { label: "Kubernetes", Icon: IconCloud },
  { label: "Python", Icon: IconBrandPython },
  { label: "TDD", Icon: IconFlask },
  { label: "Multi-Agent", Icon: IconGitBranch },
];

export function EditorialHero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative mx-auto w-full max-w-[700px] px-5 pt-8 pb-8 sm:px-8 sm:pt-12">
      {/* Subtle stroke-only gutter scribbles on lg+ */}
      <div aria-hidden="true" className="pointer-events-none hidden select-none lg:block">
        <svg
          viewBox="0 0 40 32"
          fill="none"
          className="text-muted/35 absolute top-10 -left-24 h-8 w-10"
        >
          <rect x="2" y="3" width="36" height="26" rx="4" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M9 13l5 4-5 4M18 21h9"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="text-muted/75 absolute top-44 -left-20 flex items-center gap-1">
          <span className="font-[family-name:var(--font-handwriting)] text-base">
            ship clean
          </span>
          <svg viewBox="0 0 24 14" fill="none" className="text-accent/70 h-3 w-5">
            <path d="M2 8c6-4 13-3 19 1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            <path
              d="M17 5l4 4-5 1.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="text-muted/35 absolute bottom-10 -left-24 h-9 w-9"
        >
          <path
            d="M14 4l2.2 6.8L23 13l-6.8 2.2L14 22l-2.2-6.8L5 13l6.8-2.2L14 4z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M28 20l1.2 3.8L33 25l-3.8 1.2L28 30l-1.2-3.8L23 25l3.8-1.2L28 20z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          viewBox="0 0 32 36"
          fill="none"
          className="text-muted/35 absolute top-16 -right-24 h-9 w-8"
        >
          <path
            d="M16 5a8 8 0 0 0-5 14.2V23h10v-3.8A8 8 0 0 0 16 5z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M12.5 26.5h7M13.5 30h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        <svg
          viewBox="0 0 34 28"
          fill="none"
          className="text-muted/35 absolute bottom-12 -right-24 h-7 w-8"
        >
          <path
            d="M31 3L3 13.5l10 3.5L26 7l-9 12 8.5 5L31 3z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Clean top header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="border-border border-b pb-6"
      >
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h1 className="font-display text-foreground relative inline-block text-2xl font-semibold tracking-tight sm:text-3xl">
            <span>@istmx/skills</span>
            <TitleScribbleUnderline />
          </h1>
          <HandDrawnBadge label="v3.0.1" />
        </div>
        <p className="text-muted font-secondary mt-3 text-sm italic sm:text-base">
          Modular engineering skills for AI coding agents.
        </p>
      </motion.div>

      {/* Editorial intro paragraphs with inline icon badges */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.05 }}
        className="text-foreground/90 mt-6 space-y-4 text-sm leading-relaxed sm:text-[15px]"
      >
        <p className="text-pretty">
          A source-first collection of{" "}
          <HighlightedPhrase>22 core engineering skills</HighlightedPhrase> and 20
          day-to-day workflows that teach AI coding agents how to architect
          systems, enforce clean boundaries, write failing tests first, and verify
          every change before claiming done.
        </p>

        <p className="leading-[1.9] text-pretty">
          Built for backend and systems work with{" "}
          {INLINE_STACK.map(({ label, Icon }, idx) => (
            <span key={label}>
              <span className="border-border bg-surface/65 text-foreground/90 inline-flex items-center gap-1 rounded border px-1.5 py-0.5 align-middle font-mono text-[11.5px] leading-none">
                <Icon size={12.5} stroke={1.75} className="text-accent shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </span>
              {idx < INLINE_STACK.length - 1 ? ", " : " "}
            </span>
          ))}
          — installed individually into{" "}
          <code className="font-mono text-xs text-foreground">.agents/skills/</code>{" "}
          so each skill works in any Markdown based coding tool.
        </p>

        <p className="text-pretty">
          Start with{" "}
          <HighlightedLink href="/docs/istmx-architecture">
            istmx-architecture
          </HighlightedLink>{" "}
          to run a one-by-one discovery interview and hydrate root{" "}
          <code className="font-mono text-xs">AGENTS.md</code> without overwriting
          existing framework or tool instructions, or pair it with{" "}
          <HighlightedLink href="/docs/istmx-clean-code">
            istmx-clean-code
          </HighlightedLink>
          .
        </p>
      </motion.div>

      {/* Explore links row */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="text-muted mr-1 font-mono text-[11px] tracking-[0.14em] uppercase">
            Explore
          </span>
          <a
            href="https://github.com/istmX/skills"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="border-border bg-surface/50 text-muted hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-accent flex size-9 items-center justify-center rounded-lg border transition-colors active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <IconBrandGithub size={17} stroke={1.75} aria-hidden="true" />
          </a>
          <a
            href="https://www.npmjs.com/package/@istmx/skills"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="npm package"
            className="border-border bg-surface/50 text-muted hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-accent flex size-9 items-center justify-center rounded-lg border transition-colors active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <IconBrandNpm size={17} stroke={1.75} aria-hidden="true" />
          </a>
          <Link
            href="/docs/istmx-architecture"
            aria-label="Documentation"
            className="border-border bg-surface/50 text-muted hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-accent flex size-9 items-center justify-center rounded-lg border transition-colors active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <IconBook size={17} stroke={1.75} aria-hidden="true" />
          </Link>
        </div>

        <Link
          href="/skills"
          className="text-muted hover:text-accent focus-visible:outline-accent font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Browse the skills library →
        </Link>
      </div>
    </section>
  );
}
