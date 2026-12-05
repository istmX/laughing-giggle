import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft } from "@tabler/icons-react";
import { EditorialNavbar } from "@/components/EditorialNavbar";
import { TitleScribbleUnderline } from "@/components/EditorialMarks";
import { DynamicFooter } from "@/components/editorial-footer";
import { SkillToc } from "@/components/SkillToc";
import { DocsIndexBrowser } from "@/components/DocsIndexBrowser";
import { SkillArticleSections } from "@/components/SkillArticleSections";
import { WorkflowSuiteArticle } from "@/components/WorkflowSuiteArticle";
import {
  ALL_SKILLS,
  CORE_SKILLS,
  WORKFLOW_SKILLS,
  getSkillBySlug,
  WORKFLOW_OVERVIEW,
  type SkillDoc,
} from "@/lib/skills-catalog";
import { WORKFLOW_INSTALL_COMMAND } from "@/lib/workflow-catalog";
import {
  DOCS_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-metadata";

const SKILL_TOC = [
  { id: "overview", label: "Overview" },
  { id: "why-it-exists", label: "Why It Exists" },
  { id: "core-rules", label: "Core Rules" },
  { id: "examples", label: "Examples & CLI" },
  { id: "package-files", label: "Package Files" },
  { id: "details", label: "Details" },
  { id: "links", label: "Links" },
];

const SUITE_TOC = [
  ...SKILL_TOC.slice(0, 3),
  { id: "included-workflows", label: "Included workflows" },
  ...SKILL_TOC.slice(3),
];

export async function generateStaticParams() {
  return [
    { slug: [] },
    ...ALL_SKILLS.map((s) => ({ slug: [s.slug] })),
    { slug: [WORKFLOW_OVERVIEW.slug] },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const resolved = await params;
  const targetSlug = resolved.slug?.[0];

  if (!targetSlug) {
    return {
      title: `Documentation | ${SITE_NAME}`,
      description: DOCS_DESCRIPTION,
      alternates: { canonical: `${SITE_URL}/docs` },
    };
  }

  const skill = getSkillBySlug(targetSlug);
  if (!skill) return { title: `Skill Not Found | ${SITE_NAME}` };

  return {
    title: `${skill.name} | ${SITE_NAME}`,
    description: `${skill.tagline} ${skill.overview}`,
    keywords: [SITE_NAME, skill.name, skill.group, skill.category, ...skill.tags],
    alternates: { canonical: `${SITE_URL}/docs/${skill.slug}` },
  };
}

function DocsIndexView() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorialNavbar />
      <div className="mx-auto w-full max-w-[700px] px-5 pt-8 pb-16 sm:px-8 sm:pt-12">
        <header className="border-border border-b pb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="font-display text-foreground relative inline-block text-2xl font-semibold tracking-tight sm:text-3xl">
              <span>Documentation</span>
              <TitleScribbleUnderline />
            </h1>
            <span className="text-muted font-mono text-xs tabular-nums">
              {ALL_SKILLS.length} skills
            </span>
          </div>
          <p className="text-muted font-secondary mt-3 text-sm italic sm:text-base">
            Read the rules, examples, and files behind each skill.
          </p>
        </header>
        <DocsIndexBrowser
          skills={CORE_SKILLS}
          workflowSkills={WORKFLOW_SKILLS}
          workflowOverview={WORKFLOW_OVERVIEW}
        />
      </div>
      <DynamicFooter />
    </main>
  );
}

function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/skills"
      className={`text-muted hover:text-accent focus-visible:outline-accent inline-flex items-center gap-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <IconArrowLeft size={13} stroke={1.8} aria-hidden="true" />
      <span>All Skills</span>
    </Link>
  );
}

function ArticleHeader({ skill }: { skill: SkillDoc }) {
  return (
    <header className="border-border border-b pb-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-foreground relative inline-block text-2xl font-semibold tracking-tight sm:text-3xl">
          <span>{skill.name}</span>
          <TitleScribbleUnderline />
        </h1>
        <span className="text-muted font-mono text-xs tabular-nums">
          {skill.group} · v3.0.1
        </span>
      </div>
      <p className="text-muted font-secondary mt-3 text-sm italic sm:text-base">
        {skill.tagline}
      </p>
    </header>
  );
}

export default async function SkillDocsPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const resolved = await params;
  const targetSlug = resolved.slug?.[0];
  if (!targetSlug) return <DocsIndexView />;

  const docSkills = [...CORE_SKILLS, WORKFLOW_OVERVIEW, ...WORKFLOW_SKILLS];
  const skillIndex = docSkills.findIndex((s) => s.slug === targetSlug);
  if (skillIndex === -1) notFound();

  const skill = docSkills[skillIndex];
  const isSuite = skill.slug === WORKFLOW_OVERVIEW.slug;
  const isWorkflow = skill.group === "Workflow";
  const prevSkill = skillIndex > 0 ? docSkills[skillIndex - 1] : null;
  const nextSkill =
    skillIndex < docSkills.length - 1 ? docSkills[skillIndex + 1] : null;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorialNavbar />
      <div className="mx-auto flex w-full max-w-[1040px] justify-center gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
        <aside className="hidden w-40 shrink-0 lg:block">
          <div className="sticky top-12">
            <BackLink />
            <SkillToc items={isSuite ? SUITE_TOC : SKILL_TOC} />
          </div>
        </aside>

        <article className="relative w-full min-w-0 max-w-[65ch]">
          <div className="mb-6 lg:hidden">
            <BackLink />
          </div>
          <ArticleHeader skill={skill} />
          <SkillArticleSections
            skill={skill}
            prevSkill={prevSkill}
            nextSkill={nextSkill}
            installCommand={isWorkflow ? WORKFLOW_INSTALL_COMMAND : undefined}
            isWorkflow={isWorkflow}
            isSuite={isSuite}
            extraSection={
              isSuite ? <WorkflowSuiteArticle workflows={WORKFLOW_SKILLS} /> : undefined
            }
          />
        </article>
      </div>
      <DynamicFooter />
    </main>
  );
}
