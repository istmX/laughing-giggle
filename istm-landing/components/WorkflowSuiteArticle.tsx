"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { WORKFLOW_DETAILS, WORKFLOW_PHASES } from "@/lib/workflow-catalog";
import type { SkillDoc } from "@/lib/skills-catalog";

function PhaseGroup({
  label,
  skills,
  reduced,
}: {
  label: string;
  skills: SkillDoc[];
  reduced: boolean;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: reduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.3, ease: "easeOut" }}
      className="scroll-mt-10 py-6"
    >
      <h4 className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
        {label}
      </h4>
      <ul className="divide-border divide-y">
        {skills.map((skill) => (
          <li key={skill.slug}>
            <Link
              href={`/docs/${skill.slug}`}
              className="focus-visible:outline-accent group flex items-baseline justify-between gap-4 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span className="min-w-0 flex-1">
                <span className="text-foreground group-hover:text-accent font-mono text-[13px] font-medium transition-colors">
                  {skill.name}
                </span>
                <span className="text-foreground/80 mt-0.5 block max-w-[62ch] text-sm leading-relaxed text-pretty">
                  {WORKFLOW_DETAILS[skill.slug].tagline}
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
    </motion.section>
  );
}

export function WorkflowSuiteArticle({ workflows }: { workflows: SkillDoc[] }) {
  const reduced = Boolean(useReducedMotion());
  const bySlug = new Map(workflows.map((workflow) => [workflow.slug, workflow]));

  return (
    <section
      id="included-workflows"
      className="border-border relative scroll-mt-10 border-t py-7"
    >
      <h2 className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
        Included workflows
      </h2>
      <h3 className="font-display text-foreground mt-2 text-base font-semibold tracking-tight sm:text-lg">
        Pick the guide for the work at hand
      </h3>
      <p className="text-foreground/80 mt-3 max-w-[62ch] text-sm leading-relaxed text-pretty">
        Each guide has one job. Open one to read its rules, examples, and the
        files it ships.
      </p>

      <div className="mt-4 divide-y divide-border">
        {WORKFLOW_PHASES.map((phase) => (
          <PhaseGroup
            key={phase.label}
            label={phase.label}
            reduced={reduced}
            skills={phase.slugs
              .map((slug) => bySlug.get(slug))
              .filter((item): item is SkillDoc => Boolean(item))}
          />
        ))}
      </div>
    </section>
  );
}
