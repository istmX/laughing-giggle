"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconCheck,
  IconCopy,
  IconLayersSubtract,
  IconCode,
  IconServer,
  IconShieldCheck,
  IconBolt,
} from "@tabler/icons-react";
import { CORE_SKILLS, type SkillDoc } from "@/lib/skills-catalog";
import { HandDrawnBadge } from "@/components/hand-drawn-badge";
import { TitleScribbleUnderline } from "@/components/EditorialMarks";

function CategoryGlyph({ category }: { category: SkillDoc["category"] }) {
  const props = {
    size: 14,
    stroke: 1.75,
    className: "text-muted shrink-0",
    "aria-hidden": true as const,
  };
  switch (category) {
    case "Architecture & Planning":
      return <IconLayersSubtract {...props} />;
    case "Code Quality & TDD":
      return <IconCode {...props} />;
    case "Backend & Systems":
      return <IconServer {...props} />;
    case "Security, Ops & ML":
      return <IconShieldCheck {...props} />;
    case "Workflow":
      return <IconBolt {...props} />;
  }
}

export function CoreSkillsList() {
  const featured = CORE_SKILLS.filter((s) => s.featured);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopyCommand = async (slug: string) => {
    try {
      await navigator.clipboard.writeText(`npx @istmx/skills ${slug}`);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section className="mx-auto w-full max-w-[700px] px-5 py-8 sm:px-8">
      <div className="border-border border-t pt-8">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
            Core Skills
          </h2>
          <Link
            href="/skills"
            className="text-accent hover:underline font-mono text-xs underline-offset-4"
          >
            Explore the skills library →
          </Link>
        </div>

        <div className="space-y-9">
          {featured.map((skill) => {
            const isCopied = copiedSlug === skill.slug;
            return (
              <article key={skill.slug} className="group">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  {skill.status && (
                    <HandDrawnBadge
                      label={skill.status === "NEW" ? "New" : "Updated"}
                    />
                  )}
                  <Link
                    href={`/docs/${skill.slug}`}
                    className="font-display text-foreground hover:text-accent relative inline-block text-base font-semibold tracking-tight transition-colors"
                  >
                    <span>{skill.name}</span>
                    <TitleScribbleUnderline />
                  </Link>
                  <span className="text-muted text-xs sm:text-sm">
                    ~ {skill.category}
                  </span>
                </div>

                <p className="text-foreground/85 mt-3 text-sm leading-relaxed text-pretty">
                  {skill.overview}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted">
                    <CategoryGlyph category={skill.category} />
                    <span>{skill.tags.slice(0, 3).join(" · ")}</span>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(skill.slug)}
                      className="text-accent hover:underline inline-flex items-center gap-1 underline-offset-4"
                    >
                      {isCopied ? (
                        <>
                          <IconCheck size={12} stroke={2} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <IconCopy size={12} stroke={1.75} aria-hidden="true" />
                          <span>Copy command</span>
                        </>
                      )}
                    </button>

                    <Link
                      href={`/docs/${skill.slug}`}
                      className="text-muted hover:text-foreground transition-colors"
                    >
                      Docs →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/skills"
            className="text-muted hover:text-accent font-mono text-xs transition-colors"
          >
            Explore the skills library →
          </Link>
        </div>
      </div>
    </section>
  );
}
