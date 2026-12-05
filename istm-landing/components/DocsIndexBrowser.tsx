"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { IconSearch, IconX } from "@tabler/icons-react";
import { HandDrawnBadge } from "@/components/hand-drawn-badge";
import { WorkflowPinnedNote } from "@/components/WorkflowPinnedNote";
import type { SkillDoc } from "@/lib/skills-catalog";

const CATEGORIES: SkillDoc["category"][] = [
  "Architecture & Planning",
  "Code Quality & TDD",
  "Backend & Systems",
  "Security, Ops & ML",
];

export function DocsIndexBrowser({
  skills,
  workflowSkills,
  workflowOverview,
}: {
  skills: SkillDoc[];
  workflowSkills: SkillDoc[];
  workflowOverview: SkillDoc;
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return skills;
    return [...skills, ...workflowSkills].filter((skill) =>
      `${skill.name} ${skill.tagline} ${skill.tags.join(" ")}`
        .toLowerCase()
        .includes(normalized),
    );
  }, [query, skills, workflowSkills]);
  const isSearching = query.trim().length > 0;

  return (
    <div>
      <label className="border-border bg-surface/50 focus-within:border-accent/50 mt-6 flex items-center gap-2 rounded-lg border px-3">
        <IconSearch size={15} className="text-muted shrink-0" aria-hidden="true" />
        <span className="sr-only">Search documentation</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search skills and documentation..."
          className="text-foreground placeholder:text-muted min-w-0 flex-1 bg-transparent py-2.5 text-sm outline-none"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="text-muted hover:text-foreground cursor-pointer">
            <IconX size={15} aria-hidden="true" />
          </button>
        )}
      </label>

      {!isSearching && (
        <section className="border-border relative mt-6 border-t pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-2">
              <HandDrawnBadge label="Pinned" />
              <Link
                href={`/docs/${workflowOverview.slug}`}
                className="focus-visible:outline-accent font-display text-foreground hover:text-accent text-base font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {workflowOverview.name}
              </Link>
            </div>
            <WorkflowPinnedNote />
          </div>
          <p className="text-muted font-secondary mt-2 max-w-[62ch] text-sm leading-relaxed italic">
            {workflowOverview.tagline}
          </p>
        </section>
      )}

      <div className="divide-border divide-y">
        {(isSearching ? ["Search results" as const] : CATEGORIES).map((category) => {
          const items = isSearching
            ? filtered
            : filtered.filter((skill) => skill.category === category);
          if (!items.length) return null;
          return (
            <section key={category} className="py-6">
              <h2 className="text-muted mb-3 font-mono text-[11px] font-medium tracking-[0.14em] uppercase">{category}</h2>
              <div className="divide-border divide-y">
                {items.map((skill) => (
                  <Link key={skill.slug} href={`/docs/${skill.slug}`} className="focus-visible:outline-accent group flex items-baseline justify-between gap-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2">
                    <span className="min-w-0 flex-1">
                      <span className="font-mono text-[13px] font-medium text-foreground group-hover:text-accent">{skill.name}</span>
                      {skill.status && <span className="ml-2 inline-flex align-middle"><HandDrawnBadge label={skill.status === "NEW" ? "New" : "Updated"} /></span>}
                      <span className="text-muted mt-0.5 block truncate text-xs">{skill.tagline}</span>
                    </span>
                    <span aria-hidden="true" className="text-muted group-hover:text-accent font-mono text-xs">→</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        {isSearching && filtered.length === 0 && <p className="text-muted py-8 text-sm">No skills match “{query}”.</p>}
      </div>
    </div>
  );
}
