import type { ReactNode } from "react";
import Link from "next/link";
import {
  HighlightedPhrase,
  MarginNote,
} from "@/components/EditorialMarks";
import { SkillCommandExample } from "@/components/SkillCommandExample";
import { PACKAGE_FILE_MAP } from "@/lib/package-file-map";
import { SKILL_SOURCE_DESCRIPTIONS } from "@/lib/skill-source-descriptions";
import { SKILL_USAGE } from "@/lib/skill-usage";
import type { SkillDoc } from "@/lib/skills-catalog";

function fileNote(file: string): string {
  if (file.startsWith("SKILL")) return "Entry point and rules";
  if (file.startsWith("templates/")) return "Template for generated files";
  if (file.startsWith("references/")) return "Reference guide";
  if (file.startsWith("scripts/")) return "Bundled helper script";
  if (file.startsWith("modes/")) return "Execution mode";
  if (file.startsWith("sections/")) return "Document section";
  if (file.startsWith("agent-modes/")) return "Agent mode";
  if (file.startsWith("internal/")) return "Internal guide";
  return "Included module";
}

const SECTION_CLASS = "border-border relative scroll-mt-10 border-t py-7";
const EYEBROW_CLASS =
  "text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase";
const HEADING_CLASS =
  "font-display text-foreground mt-2 text-base font-semibold tracking-tight sm:text-lg";

export function SkillArticleSections({
  skill,
  prevSkill,
  nextSkill,
  installCommand,
  extraSection,
  isWorkflow = false,
  isSuite = false,
}: {
  skill: SkillDoc;
  prevSkill: SkillDoc | null;
  nextSkill: SkillDoc | null;
  installCommand?: string;
  extraSection?: ReactNode;
  isWorkflow?: boolean;
  isSuite?: boolean;
}) {
  const install = installCommand ?? `npx @istmx/skills ${skill.slug}`;
  const details = [
    { label: "Package", value: `@istmx/skills (${skill.name})` },
    { label: "Category", value: `${skill.group} · ${skill.category}` },
    { label: "Install", value: install },
    { label: "Target", value: "./.agents/skills/ or ~/.agents/skills/" },
    { label: "Files", value: `${skill.packageFiles.length} included modules` },
  ];

  return (
    <>
      <section id="overview" className="border-border relative scroll-mt-10 py-7">
        <h2 className={EYEBROW_CLASS}>Overview</h2>
        <h3 className={HEADING_CLASS}>What {skill.name} does</h3>
        <p className="text-foreground/90 mt-3 max-w-[65ch] text-sm leading-relaxed text-pretty sm:text-[15px]">
          {skill.overview}
        </p>
        {!skill.overview.includes(skill.highlightPhrase) && (
          <p className="text-foreground/90 mt-3 max-w-[65ch] text-sm leading-relaxed sm:text-[15px]">
            In short, <HighlightedPhrase>{skill.highlightPhrase}</HighlightedPhrase>.
          </p>
        )}
        {SKILL_SOURCE_DESCRIPTIONS[skill.slug] && (
          <div className="border-accent/40 mt-5 border-l-2 pl-4">
            <p className="text-muted font-mono text-[11px] tracking-[0.14em] uppercase">
              From the skill file
            </p>
            <p className="text-foreground/80 mt-1.5 max-w-[65ch] text-sm leading-relaxed text-pretty">
              {SKILL_SOURCE_DESCRIPTIONS[skill.slug]}
            </p>
          </div>
        )}
        <MarginNote note={skill.marginNote} />
      </section>

      <section id="why-it-exists" className={SECTION_CLASS}>
        <h2 className={EYEBROW_CLASS}>Why It Exists</h2>
        <h3 className={HEADING_CLASS}>
          {isSuite ? "Why the suite exists" : "Stopping agent drift before it starts"}
        </h3>
        <p className="text-foreground/90 mt-3 max-w-[65ch] text-sm leading-relaxed text-pretty sm:text-[15px]">
          {skill.whyItExists}
        </p>
      </section>

      <section id="core-rules" className={SECTION_CLASS}>
        <h2 className={EYEBROW_CLASS}>Core Rules</h2>
        <h3 className={HEADING_CLASS}>Non-negotiable engineering guardrails</h3>
        <ul className="text-foreground/90 mt-4 max-w-[65ch] space-y-2.5 text-sm leading-relaxed sm:text-[15px]">
          {skill.rules.map((rule) => (
            <li key={rule} className="flex gap-2.5">
              <span className="text-accent mt-1.5 size-1.5 shrink-0 rounded-full bg-current" />
              <span className="text-pretty">{rule}</span>
            </li>
          ))}
        </ul>
      </section>

      {extraSection}

      <section id="examples" className={SECTION_CLASS}>
        <h2 className={EYEBROW_CLASS}>Examples &amp; CLI</h2>
        <h3 className={HEADING_CLASS}>Install and invoke in seconds</h3>
        <p className="text-foreground/90 mt-3 max-w-[65ch] text-sm leading-relaxed text-pretty sm:text-[15px]">
          {isWorkflow ? (
            <>
              Install the whole workflow suite into your project or global{" "}
              <code className="font-mono text-xs">.agents/skills/</code>. One
              command brings in every guide. Then invoke a guide by its own
              name, for example <code className="font-mono text-xs">/istm-review</code>.
            </>
          ) : (
            <>
              Install {skill.name} into your project or global{" "}
              <code className="font-mono text-xs">.agents/skills/</code>, then
              trigger it in your prompt.
            </>
          )}
        </p>
        <SkillCommandExample slug={skill.slug} command={install} />
        <p className="text-foreground/80 mt-3 max-w-[65ch] text-sm leading-relaxed text-pretty">
          {skill.exampleOutcome}
        </p>

        {SKILL_USAGE[skill.slug] && (
          <div className="border-border bg-surface/50 mt-6 rounded-lg border px-4 py-3">
            <p className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
              Usage examples
            </p>
            <ol className="mt-3 space-y-3">
              {SKILL_USAGE[skill.slug].map((prompt) => (
                <li
                  key={prompt}
                  className="border-border border-t pt-3 first:border-0 first:pt-0"
                >
                  <p className="text-foreground/90 max-w-[65ch] text-sm leading-relaxed text-pretty">
                    <code className="text-foreground font-mono text-xs">
                      /{skill.slug}
                    </code>{" "}
                    <span className="text-foreground/80">{prompt}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      <section id="package-files" className={SECTION_CLASS}>
        <h2 className={EYEBROW_CLASS}>Package Files</h2>
        <h3 className={HEADING_CLASS}>What ships inside {skill.name}</h3>
        <dl className="divide-border mt-4 divide-y">
          {PACKAGE_FILE_MAP[skill.slug] ? (
            <>
              <div className="grid gap-x-6 gap-y-0.5 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)]">
                <dt className="text-foreground/90 min-w-0 break-words font-mono text-xs">SKILL.md</dt>
                <dd className="text-muted text-xs leading-relaxed">Entry point and rules</dd>
                <dd className="text-muted text-xs leading-relaxed">First read on every run</dd>
              </div>
              {PACKAGE_FILE_MAP[skill.slug].map((entry) => (
                <div
                  key={entry.file}
                  className="grid gap-x-6 gap-y-0.5 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)]"
                >
                  <dt className="text-foreground/90 min-w-0 break-words font-mono text-xs">{entry.file}</dt>
                  <dd className="text-muted text-xs leading-relaxed">{entry.purpose}</dd>
                  <dd className="text-muted text-xs leading-relaxed">{entry.whenToRead}</dd>
                </div>
              ))}
            </>
          ) : (
            skill.packageFiles.map((file) => (
              <div
                key={file}
                className="grid gap-x-6 gap-y-0.5 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline"
              >
                <dt className="text-foreground/90 min-w-0 break-words font-mono text-xs">{file}</dt>
                <dd className="text-muted text-xs leading-relaxed">{fileNote(file)}</dd>
              </div>
            ))
          )}
        </dl>
      </section>

      <section id="details" className={SECTION_CLASS}>
        <h2 className={EYEBROW_CLASS}>Details</h2>
        <dl className="mt-4 space-y-3">
          {details.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 sm:grid-cols-[112px_1fr] sm:items-baseline sm:gap-4"
            >
              <dt className="text-muted font-mono text-xs">{row.label}</dt>
              <dd className="text-foreground/90 break-words text-sm leading-relaxed">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {skill.tags.map((tag) => (
            <span
              key={tag}
              className="border-border bg-surface/50 text-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section id="links" className={SECTION_CLASS}>
        <h2 className={EYEBROW_CLASS}>Links</h2>
        <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs">
          <a
            href={`https://github.com/istmX/skills/tree/main/${
              skill.group === "Core"
                ? skill.slug
                : skill.slug === "istm-workflow"
                  ? "istm-workflow"
                  : `istm-workflow/${skill.slug}`
            }`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline-offset-4 hover:underline"
          >
            View source on GitHub →
          </a>
          <a
            href="https://www.npmjs.com/package/@istmx/skills"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            @istmx/skills on npm →
          </a>
        </div>
      </section>

      <nav
        aria-label="Skill pagination"
        className="border-border flex items-center justify-between gap-4 border-t pt-6 font-mono text-xs"
      >
        {prevSkill ? (
          <Link href={`/docs/${prevSkill.slug}`} className="text-muted transition-colors hover:text-accent">
            ← {prevSkill.name}
          </Link>
        ) : (
          <span />
        )}
        {nextSkill ? (
          <Link href={`/docs/${nextSkill.slug}`} className="text-muted transition-colors hover:text-accent">
            {nextSkill.name} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  );
}
