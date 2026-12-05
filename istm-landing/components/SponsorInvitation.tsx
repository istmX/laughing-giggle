import Link from "next/link";

export function SponsorInvitation() {
  return (
    <section className="mx-auto w-full max-w-[700px] px-5 py-8 sm:px-8">
      <div className="border-border border-t pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="font-display text-foreground text-base font-semibold tracking-tight">Sponsor ISTMX Skills</h2>
            <p className="text-muted mt-1.5 text-sm">The first sponsor spot is open and will be featured here.</p>
          </div>
          <Link href="/sponsor" className="text-accent hover:underline focus-visible:outline-accent font-mono text-xs underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">Sponsor ISTMX Skills →</Link>
        </div>
      </div>
    </section>
  );
}
