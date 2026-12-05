"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DIRECTORY_SKILLS, type SkillDoc } from "@/lib/skills-catalog";

export type DirectoryCategory = "All" | SkillDoc["category"];

export const DIRECTORY_TABS: Array<{ id: DirectoryCategory; label: string }> = [
  { id: "All", label: "All" },
  { id: "Architecture & Planning", label: "Architecture" },
  { id: "Code Quality & TDD", label: "Clean Code" },
  { id: "Backend & Systems", label: "Backend" },
  { id: "Security, Ops & ML", label: "Security & Ops" },
  { id: "Workflow", label: "Workflow" },
];

export function useSkillsDirectory(skills: SkillDoc[] = DIRECTORY_SKILLS) {
  const [activeCategory, setActiveCategory] = useState<DirectoryCategory>("All");
  const [query, setQuery] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const countsByCategory = useMemo(() => {
    const counts: Record<DirectoryCategory, number> = {
      All: skills.length,
      "Architecture & Planning": 0,
      "Code Quality & TDD": 0,
      "Backend & Systems": 0,
      "Security, Ops & ML": 0,
      Workflow: 0,
    };
    for (const s of skills) {
      counts[s.category] += 1;
    }
    return counts;
  }, [skills]);

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter((skill) => {
      const inCategory =
        activeCategory === "All" || skill.category === activeCategory;
      if (!inCategory) return false;
      if (!q) return true;
      return (
        skill.name.toLowerCase().includes(q) ||
        skill.tagline.toLowerCase().includes(q)
      );
    });
  }, [skills, activeCategory, query]);

  const clearFilters = useCallback(() => {
    setQuery("");
    setActiveCategory("All");
    setIsExpanded(false);
  }, []);

  const selectCategory = useCallback((category: DirectoryCategory) => {
    setActiveCategory(category);
    setIsExpanded(false);
  }, []);

  // Press "/" to focus search input when not already typing in a field
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleTabKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex = index;
      if (e.key === "ArrowRight") {
        nextIndex = (index + 1) % DIRECTORY_TABS.length;
      } else if (e.key === "ArrowLeft") {
        nextIndex = (index - 1 + DIRECTORY_TABS.length) % DIRECTORY_TABS.length;
      } else if (e.key === "Home") {
        nextIndex = 0;
      } else if (e.key === "End") {
        nextIndex = DIRECTORY_TABS.length - 1;
      } else {
        return;
      }
      e.preventDefault();
      const nextTab = DIRECTORY_TABS[nextIndex];
      setActiveCategory(nextTab.id);
      setIsExpanded(false);
      tabRefs.current[nextIndex]?.focus();
    },
    []
  );

  return {
    activeCategory,
    setActiveCategory: selectCategory,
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
  };
}
