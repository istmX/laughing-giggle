import type { Metadata } from "next";
import Link from "next/link";
import { EditorialNavbar } from "@/components/EditorialNavbar";
import { TitleScribbleUnderline } from "@/components/EditorialMarks";
import { DynamicFooter } from "@/components/editorial-footer";
import { CORE_SKILLS, WORKFLOW_OVERVIEW, type SkillDoc } from "@/lib/skills-catalog";
import { HandDrawnBadge } from "@/components/hand-drawn-badge";
import { WorkflowPinnedNote } from "@/components/WorkflowPinnedNote";

export const metadata: Metadata = {
  title: "All Skills | @istmx/skills",
  description:
    "Browse all 22 core istmx-* engineering skills and 20 istm-workflow skills.",
  alternates: {
    canonical: "https://skills.istmx.xyz/skills",
  },
};

const CORE_CATEGORIES: Array<SkillDoc["category"]> = [
  "Architecture & Planning",
  "Code Quality & TDD",
  "Backend & Systems",
  "Security, Ops & ML",
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorialNavbar />

      <div className="mx-auto w-full max-w-[700px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12">
        <header className="border-border border-b pb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="font-display text-foreground relative inline-block text-2xl font-semibold tracking-tight sm:text-3xl">
              <span>Skills</span>
              <TitleScribbleUnderline />
            </h1>
            <span className="text-muted font-mono text-xs tabular-nums">
              22 core skills + workflow suite
            </span>
          </div>
          <p className="text-muted font-secondary mt-3 text-sm italic sm:text-base">
            Install core skills individually into{" "}
            <code className="font-mono text-xs not-italic">.agents/skills/</code>.
          </p>
        </header>

        <div className="divide-border divide-y">
          <section className="border-border py-7">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex flex-wrap items-baseline gap-2">
                <HandDrawnBadge label="Pinned" />
                <Link
                  href={`/docs/${WORKFLOW_OVERVIEW.slug}`}
                  className="focus-visible:outline-accent font-display text-foreground hover:text-accent text-base font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {WORKFLOW_OVERVIEW.name}
                </Link>
              </div>
              <WorkflowPinnedNote />
            </div>
            <p className="text-muted font-secondary max-w-[62ch] text-sm leading-relaxed italic">
              {WORKFLOW_OVERVIEW.tagline}
            </p>
          </section>
          {CORE_CATEGORIES.map((category) => {
            const items = CORE_SKILLS.filter((s) => s.category === category);
            return (
              <section key={category} className="py-7">
                <div className="mb-4 flex items-baseline justify-between">
                  <h2 className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
                    {category}
                  </h2>
                  <span className="text-muted font-mono text-[11px] tabular-nums">
                    {items.length} skills
                  </span>
                </div>

                <div className="space-y-3">
                  {items.map((skill) => (
                    <Link
                      key={skill.slug}
                      href={`/docs/${skill.slug}`}
                      className="border-border focus-visible:outline-accent group block border-b py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-foreground group-hover:text-accent text-sm font-semibold tracking-tight transition-colors sm:text-base">
                          {skill.name}
                        </span>
                        {skill.status && <HandDrawnBadge label={skill.status === "NEW" ? "New" : "Updated"} />}
                        <code className="text-muted font-mono text-[11px]">
                          npx @istmx/skills {skill.slug}
                        </code>
                      </div>
                      <p className="text-foreground/80 mt-1.5 text-sm leading-relaxed text-pretty">
                        {skill.tagline}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}


        </div>
      </div>

      <DynamicFooter />
    </main>
  );
}
