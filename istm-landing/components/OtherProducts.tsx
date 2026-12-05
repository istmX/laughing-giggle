"use client";

import {
  Doodle,
  type DoodleKind,
  ScribbleArrow,
} from "@/components/EditorialMarks";

interface Product {
  name: string;
  doodle: DoodleKind;
  href: string;
  description: string;
  label: string;
}

const PRODUCTS: Product[] = [
  {
    name: "IstmX UI",
    doodle: "components",
    href: "https://ui.istmx.xyz",
    description:
      "A freemium component library. Free components install with the shadcn CLI; IstmX CLI and IstmX MCP come in free and paid tiers.",
    label: "Browse the component library",
  },
  {
    name: "IstmX Interfaces",
    doodle: "bot",
    href: "https://interfaces-zeta.vercel.app/",
    description:
      "Source-first AI engineering implementations. Find, install, own, and integrate real code for model routing, rate limits, retrieval, and agent infrastructure.",
    label: "Explore IstmX Interfaces",
  },
];

export function OtherProducts() {
  return (
    <section
      aria-labelledby="other-products-heading"
      className="mx-auto w-full max-w-[700px] px-5 py-8 sm:px-8"
    >
      <div className="border-border border-t pt-8">
        <div className="flex items-center gap-2">
          <a
            href="https://istmx.xyz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the author's portfolio at istmx.xyz"
            aria-describedby="cat-tooltip"
            className="focus-visible:outline-accent group/cat relative inline-flex shrink-0 items-center rounded-md p-0.5 transition-transform hover:-rotate-3 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Doodle kind="cat" className="text-foreground/70 h-9 w-9" />
            <span
              id="cat-tooltip"
              role="tooltip"
              className="border-border bg-surface/95 text-foreground pointer-events-none absolute top-full left-0 z-10 mt-1 w-max max-w-[210px] -rotate-1 rounded-md border px-2.5 py-1.5 text-left font-[family-name:var(--font-handwriting)] text-[15px] leading-none opacity-0 transition-opacity group-hover/cat:opacity-100 group-focus-visible/cat:opacity-100"
            >
              made by Aryan · istmx.xyz
            </span>
          </a>
          <ScribbleArrow direction="right" className="h-4 w-4" />
          <h2
            id="other-products-heading"
            className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase"
          >
            From the same author
          </h2>
        </div>
        <h3 className="font-display text-foreground mt-2 text-base font-semibold tracking-tight sm:text-lg">
          Try our products, our other projects too
        </h3>
        <div className="mt-3 flex items-start gap-2">
          <ScribbleArrow direction="down" className="mt-0.5 h-5 w-5" />
          <p className="text-muted font-secondary max-w-[62ch] text-sm leading-relaxed italic">
            Two more projects built for developers and AI agents.
          </p>
        </div>

        <ul className="divide-border mt-6 divide-y">
          {PRODUCTS.map((product) => (
            <li key={product.name}>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-visible:outline-accent group flex w-full min-w-0 items-start justify-between gap-5 py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="font-display text-foreground group-hover:text-accent flex flex-wrap items-center gap-x-2 text-base font-semibold tracking-tight transition-colors">
                    <Doodle kind={product.doodle} className="h-7 w-7" />
                    <span>{product.name}</span>
                  </span>
                  <span className="text-foreground/80 mt-1.5 block max-w-[62ch] text-sm leading-relaxed text-pretty">
                    {product.description}
                  </span>
                  <span className="text-accent mt-2 inline-flex flex-wrap items-center gap-1.5 font-mono text-xs underline-offset-4 group-hover:underline">
                    <ScribbleArrow direction="right" className="h-3.5 w-3.5" />
                    {product.label}
                    <span aria-hidden="true">→</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
