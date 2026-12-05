import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import { EditorialNavbar } from "@/components/EditorialNavbar";
import { TitleScribbleUnderline } from "@/components/EditorialMarks";
import { DynamicFooter } from "@/components/editorial-footer";
import { ChangelogRelease } from "@/components/ChangelogRelease";
import { SkillToc } from "@/components/SkillToc";
import { RELEASES } from "@/lib/changelog";
import {
  CORE_SKILL_COUNT,
  DOCUMENTED_SKILL_COUNT,
  SITE_NAME,
  SITE_URL,
  WORKFLOW_SKILL_COUNT,
} from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: `Changelog | ${SITE_NAME}`,
  description:
    `${RELEASES.length} releases for ${SITE_NAME}: ${CORE_SKILL_COUNT} core skills and ` +
    `${WORKFLOW_SKILL_COUNT} workflow guides, with ${DOCUMENTED_SKILL_COUNT} documented entries.`,
  alternates: { canonical: `${SITE_URL}/changelog` },
};

const TOC_ITEMS = RELEASES.map((release) => ({
  id: `v${release.version}`,
  label: `v${release.version} · ${release.title}`,
}));

export default function ChangelogPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorialNavbar />

      <div className="mx-auto flex w-full max-w-[1040px] justify-center gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
        <aside className="hidden w-36 shrink-0 md:block lg:w-40">
          <div className="sticky top-12">
            <Link
              href="/skills"
              className="text-muted hover:text-accent focus-visible:outline-accent inline-flex items-center gap-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <IconArrowLeft size={13} stroke={1.8} aria-hidden="true" />
              <span>All Skills</span>
            </Link>
            <SkillToc items={TOC_ITEMS} />
          </div>
        </aside>

        <article className="relative w-full min-w-0 max-w-[65ch]">
          <div className="mb-6 md:hidden">
            <Link
              href="/skills"
              className="text-muted hover:text-accent inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              <IconArrowLeft size={13} stroke={1.8} aria-hidden="true" />
              <span>All Skills</span>
            </Link>
          </div>

          <header className="border-border border-b pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h1 className="font-display text-foreground relative inline-block text-2xl font-semibold tracking-tight sm:text-3xl">
                <span>Changelog</span>
                <TitleScribbleUnderline />
              </h1>
              <span className="text-muted font-mono text-xs tabular-nums">
                {RELEASES.length} releases
              </span>
            </div>
            <p className="text-muted font-secondary mt-3 text-sm italic sm:text-base">
              What changed in @istmx/skills, and why.
            </p>
          </header>

          <div className="divide-border divide-y">
            {RELEASES.map((release) => (
              <ChangelogRelease key={release.version} release={release} />
            ))}
          </div>
        </article>
      </div>

      <DynamicFooter />
    </main>
  );
}
