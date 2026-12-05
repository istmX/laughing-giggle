"use client";

import { useState } from "react";
import Link from "next/link";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { BloomText } from "@/components/bloom-text";
import {
  Doodle,
  type DoodleKind,
  PaperHeartDoodle,
  ScribbleArrow,
} from "@/components/EditorialMarks";
import { copyText } from "@/lib/copy-text";
import { WORKFLOW_INSTALL_COMMAND } from "@/lib/workflow-catalog";

const QUICK_COMMANDS = [
  { label: "Architecture", cmd: "npx @istmx/skills istmx-architecture" },
  { label: "Clean Code", cmd: "npx @istmx/skills istmx-clean-code" },
  { label: "TDD & Verify", cmd: "npx @istmx/skills istmx-tdd-verify" },
  { label: "Workflow Suite", cmd: WORKFLOW_INSTALL_COMMAND },
  { label: "List All", cmd: "npx @istmx/skills --list" },
];

interface FooterLink {
  label: string;
  href: string;
  doodle: DoodleKind;
  external?: boolean;
}

const FOOTER_LINKS: FooterLink[] = [
  { label: "Skills", href: "/skills", doodle: "skills" },
  { label: "Docs", href: "/docs", doodle: "docs" },
  { label: "Changelog", href: "/changelog", doodle: "changelog" },
  { label: "Sponsor ISTMX Skills", href: "/sponsor", doodle: "sponsor" },
  { label: "X", href: "https://x.com/Istm_x", doodle: "x", external: true },
  { label: "GitHub", href: "https://github.com/istmX/skills", doodle: "github", external: true },
  { label: "npm", href: "https://www.npmjs.com/package/@istmx/skills", doodle: "npm", external: true },
  { label: "Email", href: "mailto:xparyan68@gmail.com", doodle: "email", external: true },
];

const LINK_CLASS =
  "text-muted hover:text-accent focus-visible:outline-accent inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

export function DynamicFooter() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const active = QUICK_COMMANDS[selectedIdx];

  const handleCopy = async () => {
    const didCopy = await copyText(active.cmd);
    setCopied(didCopy);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <footer className="mx-auto w-full max-w-[700px] px-5 pt-6 pb-16 sm:px-8">
      <div className="border-border border-t pt-10 text-center">
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-[11px]">
            {QUICK_COMMANDS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`cursor-pointer transition-colors focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  idx === selectedIdx
                    ? "text-accent font-medium underline decoration-accent/60 underline-offset-4"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy command ${active.cmd}`}
            className="border-border bg-surface/50 hover:border-accent/40 hover:bg-surface focus-visible:outline-accent inline-flex max-w-full cursor-pointer flex-wrap items-center justify-center gap-2.5 rounded-full border px-5 py-2 font-mono text-xs break-all text-center text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="min-w-0">{active.cmd}</span>
            {copied ? (
              <IconCheck size={13} stroke={2} className="text-accent shrink-0" aria-hidden="true" />
            ) : (
              <IconCopy size={13} stroke={1.75} className="text-muted shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="mt-16">
          <BloomText text="Thanks for visiting" trigger="inView" />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 font-mono text-xs">
            {FOOTER_LINKS.map((link, index) => (
              <span key={link.label} className="inline-flex items-center gap-3">
                {index > 0 && <span aria-hidden="true">·</span>}
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}
                  >
                    <Doodle kind={link.doodle} className="h-4 w-4" />
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className={LINK_CLASS}>
                    <Doodle kind={link.doodle} className="h-4 w-4" />
                    {link.label}
                  </Link>
                )}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            <PaperHeartDoodle className="h-8 w-8" />
            <ScribbleArrow direction="right" className="h-4 w-4" />
            <span className="text-muted font-[family-name:var(--font-handwriting)] text-base">
              love you ~aryan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
