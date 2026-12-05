import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function TitleScribbleUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 10"
      preserveAspectRatio="none"
      fill="none"
      className="text-accent/70 pointer-events-none absolute -bottom-1.5 left-0 h-2 w-full overflow-visible"
    >
      <path
        d="M1 6.5 Q 18 2, 35 6 T 70 5.5 T 105 6 T 139 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type DoodleKind =
  | "cat"
  | "components"
  | "bot"
  | "blocks"
  | "palette"
  | "rocket"
  | "archive"
  | "skills"
  | "docs"
  | "changelog"
  | "sponsor"
  | "x"
  | "github"
  | "npm"
  | "email";

export function Doodle({
  kind,
  className = "",
}: {
  kind: DoodleKind;
  className?: string;
}) {
  const paths: Record<DoodleKind, ReactNode> = {
    cat: (
      <>
        <path d="M8 14 6 4l9.5 6M32 14l2-10-9.5 6" />
        <path d="M20 9c7.7 0 14 5.8 14 13S27.7 35 20 35 6 29.2 6 22s6.3-13 14-13Z" />
        <path d="M15 20.5v.5M25 20.5v.5" strokeWidth="2.4" />
        <path d="M17.5 26c1.4 1.6 3.6 1.6 5 0" />
        <path d="M6 23H2M7 26l-3 2M34 23h4M33 26l3 2" />
      </>
    ),
    components: (
      <>
        <rect x="5" y="7" width="16" height="16" rx="2.5" />
        <rect x="19" y="13" width="16" height="16" rx="2.5" />
        <path d="M9 12h7M9 16h4M23 18h7M23 22h4" />
      </>
    ),
    bot: (
      <>
        <path d="M20 6v5M14 6h12" />
        <rect x="6" y="11" width="28" height="20" rx="5" />
        <path d="M13 19h.5M27 19h.5" strokeWidth="2.4" />
        <path d="M16 25h8M3 18h3M34 18h3" />
      </>
    ),
    blocks: (
      <>
        <rect x="5" y="5" width="12" height="12" rx="2" />
        <rect x="23" y="5" width="12" height="12" rx="2" />
        <rect x="14" y="23" width="12" height="12" rx="2" />
        <path d="M11 17v3M29 17v3M20 17v6" />
      </>
    ),
    palette: (
      <>
        <path d="M20 5c8.3 0 15 6.3 15 14 0 4-3 6-6 6h-3c-2 0-3 1.5-3 3 0 1.5 1 2.5 1 4 0 1.7-1.5 3-4 3-8.3 0-15-6.7-15-16S11.7 5 20 5Z" />
        <path d="M13 15h.5M20 12h.5M27 15h.5M16 22h.5M24 22h.5" strokeWidth="2.4" />
      </>
    ),
    rocket: (
      <>
        <path d="M20 4c5 4 8 10 8 17l-8 5-8-5c0-7 3-13 8-17Z" />
        <path d="M12 18 7 24l5 2M28 18l5 6-5 2M16 29l4 6 4-6" />
        <circle cx="20" cy="15" r="2.5" />
      </>
    ),
    archive: (
      <>
        <path d="M5 9h30v22H5zM5 9l4-5h22l4 5M5 17h30" />
        <path d="M17 23h6M20 20v6" />
      </>
    ),
    skills: (
      <>
        <path d="M8 6h20l4 4v24H8z" />
        <path d="M14 14h14M14 19h14M14 24h9" />
        <path d="M4 10v24h24" />
      </>
    ),
    docs: (
      <>
        <path d="M20 10C15 7 10 7 5 9v21c5-2 10-2 15 1 5-3 10-3 15-1V9c-5-2-10-2-15 0Z" />
        <path d="M20 10v21M9 14h7M9 18h7M24 14h7M24 18h7" />
      </>
    ),
    changelog: (
      <>
        <path d="M11 5h15l5 5v25H11z" />
        <path d="M26 5v5h5M16 15h10M16 20h10M16 25h7" />
        <path d="M8 9v25" />
      </>
    ),
    sponsor: (
      <>
        <path d="M6 16h28v18H6zM4 12h32v5H4zM20 12v22" />
        <path d="M20 12C14 12 11 9 12 6c1-3 5-2 8 2 3-4 7-5 8-2 1 3-2 6-8 6Z" />
      </>
    ),
    x: (
      <>
        <path d="M8 10c4 3 7 8 9 12M32 10c-4 3-7 8-9 12" />
        <path d="M17 22 9 32M23 22l8 10M9 32h6M25 32h6" />
        <path d="M17 10h6M20 7v6" />
      </>
    ),
    github: (
      <>
        <circle cx="12" cy="9" r="3" />
        <circle cx="28" cy="13" r="3" />
        <circle cx="16" cy="30" r="3" />
        <path d="M12 12c0 6 4 6 4 10v2M28 16c0 6-6 8-12 11" />
      </>
    ),
    npm: (
      <>
        <path d="M6 13 20 6l14 7v14L20 34 6 27Z" />
        <path d="M6 13l14 7 14-7M20 20v14" />
        <path d="M13 16h4v7h-2v-5h-2M25 16v11h-3v-8h-2v-3" />
      </>
    ),
    email: (
      <>
        <rect x="5" y="10" width="30" height="20" rx="3" />
        <path d="m6 12 14 11 14-11" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-accent/75 h-8 w-8 shrink-0 overflow-visible", className)}
    >
      {paths[kind]}
    </svg>
  );
}

export function PaperHeartDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={cn("text-[color:var(--doodle-love)] h-8 w-8 shrink-0 overflow-visible", className)}
    >
      <path
        d="M20 34C11 28 6 22 6 15c0-5 4-8 8-8 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 3 8 8 0 7-5 13-14 19Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 15c1-3 3-5 6-5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function ScribbleArrow({
  direction = "right",
  className = "",
}: {
  direction?: "right" | "left" | "down";
  className?: string;
}) {
  const paths = {
    right: "M2 9C8 6 16 6 25 8 M20 4L26 8l-6 4",
    left: "M28 9C22 6 14 6 5 8 M10 4L4 8l6 4",
    down: "M9 2C7 8 8 15 12 24 M6 18l6 6 6-7",
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 26"
      fill="none"
      className={cn("text-accent/75 h-4 w-4 shrink-0 overflow-visible", className)}
    >
      <path
        d={paths[direction]}
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HighlightedPhrase({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-accent/12 text-foreground relative inline rounded-sm px-1 py-0.5 font-medium underline decoration-accent/65 decoration-wavy underline-offset-4">
      {children}
    </mark>
  );
}

export function HighlightedLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="bg-accent/12 text-foreground decoration-accent/65 hover:decoration-accent relative inline rounded-sm px-1 py-0.5 font-medium underline decoration-wavy underline-offset-4 transition-colors"
    >
      {children}
    </Link>
  );
}

export function MarginNote({ note }: { note: string }) {
  return (
    <aside
      aria-label="Margin note"
      className="text-muted/90 mt-3 flex items-center gap-2 lg:absolute lg:top-1 lg:left-[calc(100%+16px)] lg:mt-0 lg:w-44 lg:flex-row lg:items-start lg:gap-2"
    >
      {/* Mobile / tablet: arrow points UP at the paragraph above */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 26"
        fill="none"
        className="text-accent/75 h-5 w-4 shrink-0 overflow-visible lg:hidden"
      >
        <path
          d="M12 24C14 16 12 9 8 3"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M4 8L8 2.5L13 7"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Desktop (lg+): arrow points LEFT from the right gutter */}
      <div className="hidden pt-0.5 lg:block">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 16"
          fill="none"
          className="text-accent/75 h-3.5 w-7 shrink-0 overflow-visible"
        >
          <path
            d="M30 11C21 10 12 7 3 4"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M8 1L2 4l4 5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <span className="font-secondary text-xs leading-snug italic">{note}</span>
    </aside>
  );
}

export function EditorialFooter() {
  return (
    <footer className="mx-auto w-full max-w-[700px] px-5 pt-8 pb-16 text-center sm:px-8">
      <div className="border-border border-t pt-10">
        <p className="font-display text-foreground text-xl font-semibold tracking-tight sm:text-2xl">
          Thanks for visiting
        </p>
        <p className="text-muted mt-2 font-mono text-xs">
          @istmx/skills · MIT ·{" "}
          <a
            href="https://github.com/istmX/skills"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent underline decoration-border underline-offset-4 transition-colors"
          >
            star on github
          </a>
        </p>
      </div>
    </footer>
  );
}
