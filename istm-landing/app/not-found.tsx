import Link from "next/link";
import { EditorialNavbar } from "@/components/EditorialNavbar";
import {
  Doodle,
  type DoodleKind,
  ScribbleArrow,
  TitleScribbleUnderline,
} from "@/components/EditorialMarks";
import { DynamicFooter } from "@/components/editorial-footer";

const START_POINTS: Array<{
  label: string;
  href: string;
  description: string;
  doodle: DoodleKind;
}> = [
  { label: "Home", href: "/", description: "The landing page", doodle: "blocks" },
  { label: "Skills", href: "/skills", description: "All 22 core skills and the workflow suite", doodle: "skills" },
  { label: "Docs", href: "/docs", description: "Rules, examples, and package files", doodle: "docs" },
  { label: "Changelog", href: "/changelog", description: "What changed across releases", doodle: "changelog" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorialNavbar />

      <div className="mx-auto w-full max-w-[700px] px-5 pt-8 pb-16 sm:px-8 sm:pt-12">
        <div className="border-border border-b pb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="font-display text-foreground relative inline-block text-2xl font-semibold tracking-tight sm:text-3xl">
              <span>This page isn&apos;t here</span>
              <TitleScribbleUnderline />
            </h1>
            <span className="text-muted font-mono text-xs tabular-nums">404</span>
          </div>
          <p className="text-muted font-secondary mt-3 max-w-[62ch] text-sm leading-relaxed italic sm:text-base">
            The link may be old, or the page may have moved. Pick a starting
            point below.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3">
          <Doodle kind="cat" className="text-foreground/70 h-10 w-10" />
          <ScribbleArrow direction="right" className="mt-3 h-4 w-4" />
          <p className="text-muted font-[family-name:var(--font-handwriting)] mt-2 text-base">
            wrong turn, easy fix
          </p>
        </div>

        <nav aria-label="Start points" className="mt-8">
          <p className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
            Start here
          </p>
          <ul className="divide-border mt-3 divide-y">
            {START_POINTS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="focus-visible:outline-accent group flex min-h-14 items-center gap-3 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Doodle kind={item.doodle} className="text-accent/75 h-6 w-6 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="font-display text-foreground group-hover:text-accent block text-sm font-semibold tracking-tight transition-colors">
                      {item.label}
                    </span>
                    <span className="text-foreground/80 mt-0.5 block text-sm leading-relaxed text-pretty">
                      {item.description}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-muted group-hover:text-accent shrink-0 font-mono text-xs transition-colors"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <DynamicFooter />
    </main>
  );
}
