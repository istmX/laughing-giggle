export function WorkflowPinnedNote() {
  return (
    <span className="text-muted/80 inline-flex items-center gap-1.5">
      <svg aria-hidden="true" viewBox="0 0 30 20" fill="none" className="text-accent/75 h-4 w-6 shrink-0">
        <path d="M28 3C20 3 14 7 5 15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M6 9L4 16l7-1" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-[family-name:var(--font-handwriting)] text-[15px] leading-none">
        pinned for you by me — Aryan
      </span>
    </span>
  );
}
