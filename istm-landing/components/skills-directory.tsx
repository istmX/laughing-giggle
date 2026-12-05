"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { IconSearch, IconX } from "@tabler/icons-react";
import { HandDrawnBadge } from "@/components/hand-drawn-badge";
import {
  DIRECTORY_TABS,
  useSkillsDirectory,
} from "@/hooks/use-skills-directory";
import { WORKFLOW_OVERVIEW, type SkillDoc } from "@/lib/skills-catalog";
import styles from "./skills-directory.module.css";

function highlightMatch(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="text-accent font-medium">
        {text.slice(idx, idx + q.length)}
      </span>
      {text.slice(idx + q.length)}
    </>
  );
}

function renderPrefixedName(name: string, query: string): ReactNode {
  const prefix = name.startsWith("istmx-")
    ? "istmx-"
    : name.startsWith("istm-")
      ? "istm-"
      : "";
  if (!prefix) return highlightMatch(name, query);
  return (
    <>
      <span className="text-muted">{highlightMatch(prefix, query)}</span>
      <span>{highlightMatch(name.slice(prefix.length), query)}</span>
    </>
  );
}

function shortCategoryLabel(category: SkillDoc["category"]): string {
  switch (category) {
    case "Architecture & Planning":
      return "Architecture";
    case "Code Quality & TDD":
      return "Clean Code";
    case "Backend & Systems":
      return "Backend";
    case "Security, Ops & ML":
      return "Security & Ops";
    case "Workflow":
      return "Workflow";
  }
}

function RowSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
    >
      <div className="bg-surface h-3 w-24 shrink-0 animate-pulse rounded" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="bg-surface h-3.5 w-40 animate-pulse rounded" />
        <div className="bg-surface h-3 w-3/4 animate-pulse rounded" />
      </div>
    </div>
  );
}

export function SkillsDirectory({ isLoading = false }: { isLoading?: boolean }) {
  const prefersReduced = useReducedMotion();
  const {
    activeCategory,
    setActiveCategory,
    query,
    setQuery,
    isExpanded,
    setIsExpanded,
    clearFilters,
    countsByCategory,
    filteredSkills,
    searchInputRef,
    tabRefs,
    handleTabKeyDown,
  } = useSkillsDirectory();

  const hasQuery = query.trim().length > 0;
  const orderedSkills = [...filteredSkills].sort((a, b) => {
    const rank = (skill: SkillDoc) =>
      skill.slug === "istm-workflow" ? -1 : skill.status === "NEW" ? 0 : skill.status === "UPDATED" ? 1 : 2;
    return rank(a) - rank(b);
  });
  const visibleRows =
    hasQuery || isExpanded ? orderedSkills : orderedSkills.slice(0, 8);
  const canExpand = !hasQuery && filteredSkills.length > 8 && !isExpanded;

  const countText =
    filteredSkills.length === 1
      ? "1 skill found"
      : `${filteredSkills.length} skills found`;

  return (
    <section
      aria-labelledby="skills-directory-heading"
      className="mx-auto w-full max-w-[700px] px-5 py-8 sm:px-8"
    >
      <div className="border-border border-t pt-8">
        {/* 1. Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="skills-directory-heading"
            className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase"
          >
            Skills Directory
          </h2>
          <Link
            href="/skills"
            className="text-accent focus-visible:outline-accent font-mono text-xs underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Explore the skills library →
          </Link>
        </div>

        <p className="text-muted mt-2 max-w-[60ch] text-sm leading-relaxed text-pretty">
          Focused rules you install into <code className="font-mono text-xs">.agents/skills/</code>. Open one to read what it enforces.
        </p>

        {/* 2. Tabs + Borderless Search */}
        <div className="mt-5 space-y-3">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className={`${styles.tabsScroller} border-border flex items-center gap-4 overflow-x-auto border-b pr-6 pb-px`}
          >
            {DIRECTORY_TABS.map((tab, index) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="skills-directory-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCategory(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`focus-visible:outline-accent relative inline-flex min-h-[44px] shrink-0 items-center gap-1.5 py-2 font-mono text-xs whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                    isSelected
                      ? "text-accent font-medium"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums text-[11px] opacity-75">
                    {countsByCategory[tab.id]}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="skills-directory-underline"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.2, ease: "easeOut" }
                      }
                      aria-hidden="true"
                      className="bg-accent absolute right-0 bottom-0 left-0 h-[1px]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-border focus-within:border-accent relative flex min-h-[44px] items-center border-b transition-colors">
            <label htmlFor="skills-directory-search" className="sr-only">
              Filter skills by name or description
            </label>
            <IconSearch
              size={14}
              stroke={1.75}
              aria-hidden="true"
              className="text-muted pointer-events-none shrink-0"
            />
            <input
              ref={searchInputRef}
              id="skills-directory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && query) {
                  e.preventDefault();
                  setQuery("");
                }
              }}
              placeholder="Filter skills..."
              className="text-foreground placeholder:text-muted w-full bg-transparent py-2 pr-10 pl-2.5 text-base focus:outline-none sm:text-sm"
            />

            <div className="flex shrink-0 items-center">
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="text-muted hover:text-foreground focus-visible:outline-accent relative inline-flex size-7 items-center justify-center after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <IconX size={14} stroke={1.75} aria-hidden="true" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="text-muted/75 hidden font-mono text-[11px] sm:inline"
                >
                  /
                </kbd>
              )}
            </div>
          </div>
        </div>

        {/* Polite screen-reader live region */}
        <div role="status" aria-live="polite" className="sr-only">
          {isLoading ? "Loading skills" : countText}
        </div>

        {/* 3. List / Workflow Cloud / Empty / Loading */}
        <div
          id="skills-directory-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-2"
        >
          {isLoading ? (
            <div className="divide-border divide-y">
              {Array.from({ length: 6 }).map((_, i) => (
                <RowSkeleton key={i} />
              ))}
            </div>
          ) : filteredSkills.length === 0 ? (
            <div className="py-8 text-sm">
              <span className="text-muted">
                Nothing matches &ldquo;{query.trim()}&rdquo;.{" "}
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-accent focus-visible:outline-accent font-mono text-xs underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Clear
              </button>
            </div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="divide-border divide-y"
            >
              {visibleRows.map((skill, index) => {
                const prevSkill = index > 0 ? visibleRows[index - 1] : null;
                const isFirstInGroup =
                  !prevSkill || prevSkill.category !== skill.category;
                const descId = `dir-desc-${skill.slug}`;

                return (
                  <Link
                    key={skill.slug}
                    href={`/docs/${skill.slug}`}
                    prefetch
                    title={skill.tagline}
                    aria-describedby={descId}
                    className={`${styles.skillRow} focus-visible:outline-accent group flex min-h-[44px] flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-5 focus-visible:outline-2 focus-visible:outline-offset-2`}
                  >
                    {/* Left column: category only on first consecutive row */}
                    <span className="text-muted shrink-0 font-mono text-[11px] sm:w-28">
                      {isFirstInGroup ? shortCategoryLabel(skill.category) : ""}
                    </span>

                    {/* Middle: mono name + single-line truncated description */}
                    <div className="min-w-0 flex-1">
                      <div
                        className={`${styles.rowTitle} font-mono text-[13px] font-medium text-foreground`}
                      >
                        {renderPrefixedName(skill.name, query)}
                        {skill.slug === WORKFLOW_OVERVIEW.slug && (
                          <span className="ml-2 inline-flex align-middle">
                            <HandDrawnBadge label="Pinned" />
                          </span>
                        )}
                        {skill.status && <span className="ml-2 inline-flex align-middle"><HandDrawnBadge label={skill.status === "NEW" ? "New" : "Updated"} /></span>}
                      </div>
                      <p
                        id={descId}
                        className="text-muted mt-0.5 truncate text-xs"
                      >
                        {highlightMatch(skill.tagline, query)}
                      </p>
                    </div>

                    {/* Right: arrow fading in on hover/focus */}
                    <span
                      aria-hidden="true"
                      className={`${styles.rowArrow} text-muted hidden shrink-0 font-mono text-xs sm:inline`}
                    >
                      →
                    </span>
                  </Link>
                );
              })}
            </motion.div>
          )}

          {canExpand && (
            <div className="border-border border-t pt-4">
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className="text-accent focus-visible:outline-accent inline-flex min-h-[44px] items-center font-mono text-xs underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Show all {filteredSkills.length} →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
