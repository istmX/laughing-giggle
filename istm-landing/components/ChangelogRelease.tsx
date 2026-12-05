import {
  Doodle,
  HighlightedPhrase,
  ScribbleArrow,
} from "@/components/EditorialMarks";
import type { Release } from "@/lib/changelog";

export function ChangelogRelease({ release }: { release: Release }) {
  return (
    <section
      id={`v${release.version}`}
      className="border-border scroll-mt-10 py-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-foreground flex flex-wrap items-baseline gap-x-2 text-base font-semibold tracking-tight sm:text-lg">
          <Doodle kind={release.doodle} className="h-7 w-7" />
          <span>
            v{release.version} · {release.title}
          </span>
        </h2>
        <span className="text-muted font-mono text-xs tabular-nums">
          {release.date}
        </span>
      </div>

      <p className="text-foreground/90 mt-3 max-w-[65ch] text-sm leading-relaxed text-pretty sm:text-[15px]">
        {release.summary}
      </p>
      <p className="text-foreground/80 mt-2 max-w-[65ch] text-sm leading-relaxed">
        The focus was <HighlightedPhrase>{release.highlight}</HighlightedPhrase>.
      </p>

      <div className="border-accent/40 mt-5 flex gap-2 border-l-2 pl-4">
        <ScribbleArrow direction="right" className="mt-0.5 h-4 w-4" />
        <div>
          <p className="text-muted font-mono text-[11px] tracking-[0.14em] uppercase">
            Worth knowing
          </p>
          <p className="text-foreground/80 mt-1.5 max-w-[65ch] text-sm leading-relaxed text-pretty">
            {release.note}
          </p>
        </div>
      </div>

      {release.groups.map((group) => (
        <div key={group.label} className="border-border mt-7 border-t pt-6">
          <h3 className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
            {group.label}
          </h3>
          <dl className="mt-3 space-y-4">
            {group.items.map((item) => (
              <div key={item.title}>
                <dt className="font-display text-foreground text-sm font-semibold tracking-tight">
                  {item.title}
                </dt>
                <dd className="text-foreground/80 mt-1 max-w-[65ch] text-sm leading-relaxed text-pretty">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}
