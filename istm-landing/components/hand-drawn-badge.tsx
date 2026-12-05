export function HandDrawnBadge({ label = "New" }: { label?: string }) {
  return (
    <span className="relative inline-flex items-center justify-center px-2.5 py-0.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 64 28"
        fill="none"
        preserveAspectRatio="none"
        className="text-accent/80 pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          d="M6 15C5 7 18 2 33 3C49 4 59 9 58 16C57 23 44 26 29 25C14 24 4 20 7 12"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-secondary text-accent relative text-xs leading-none italic">
        {label}
      </span>
    </span>
  );
}
