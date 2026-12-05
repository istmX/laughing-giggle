"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconBrandGithub } from "@tabler/icons-react";
import { Doodle, type DoodleKind } from "@/components/EditorialMarks";

const NAV_LINKS: Array<{ label: string; href: string; doodle: DoodleKind }> = [
  { label: "Skills", href: "/skills", doodle: "skills" },
  { label: "Docs", href: "/docs", doodle: "docs" },
  { label: "Changelog", href: "/changelog", doodle: "changelog" },
  { label: "Sponsor", href: "/sponsor", doodle: "sponsor" },
];

const MOBILE_LINK_CLASS =
  "text-foreground hover:text-accent focus-visible:outline-accent flex min-h-11 items-center gap-2.5 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

export function EditorialNavbar() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="mx-auto w-full max-w-[700px] px-4 pt-7 pb-4 sm:px-8 sm:pt-9">
      <nav
        aria-label="Primary"
        className="relative flex items-center justify-between gap-3"
      >
        <Link
          href="/"
          className="font-display text-foreground hover:text-accent focus-visible:outline-accent shrink-0 text-sm font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-base"
        >
          @istmx/skills
        </Link>

        <div className="hidden items-center gap-4 sm:flex sm:gap-5">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-muted hover:text-foreground focus-visible:outline-accent text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/istmX/skills"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star @istmx/skills on GitHub"
            className="border-border bg-surface/50 text-muted hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-accent flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <IconBrandGithub size={16} stroke={1.75} aria-hidden="true" />
          </a>
        </div>

        <button
          ref={triggerRef}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="border-border bg-surface/50 text-foreground focus-visible:outline-accent flex size-10 shrink-0 items-center justify-center rounded-lg border sm:hidden focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        {/* Handwritten gutter annotation on lg+ */}
        <div
          aria-hidden="true"
          className="text-muted/80 pointer-events-none absolute top-1/2 left-[calc(100%+14px)] hidden -translate-y-1/2 items-center gap-1.5 whitespace-nowrap select-none lg:flex"
        >
          <svg
            viewBox="0 0 28 16"
            fill="none"
            className="text-accent/75 h-3.5 w-6 shrink-0 overflow-visible"
          >
            <path
              d="M26 11C18 13 10 10 3 5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M7 3.5L2.5 4.8L4.5 9"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-[family-name:var(--font-handwriting)] text-[14px] leading-none">
            star on github
          </span>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            initial={{ opacity: 0, y: reduced ? 0 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -6 }}
            transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
            onAnimationComplete={() => {
              if (open) panelRef.current?.querySelector("a")?.focus();
            }}
            className="border-border mt-3 border-t pt-2 sm:hidden"
          >
            <ul className="divide-border divide-y">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={MOBILE_LINK_CLASS}
                  >
                    <Doodle kind={item.doodle} className="text-accent/75 h-5 w-5" />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://github.com/istmX/skills"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className={MOBILE_LINK_CLASS}
                >
                  <IconBrandGithub size={18} stroke={1.75} className="text-accent/75" aria-hidden="true" />
                  GitHub
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
