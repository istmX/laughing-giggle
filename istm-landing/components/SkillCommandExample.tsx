"use client";

import { useEffect, useRef, useState } from "react";

import { IconAlertTriangle, IconCheck, IconCopy } from "@tabler/icons-react";
import { copyText } from "@/lib/copy-text";

type CopyState = "idle" | "copied" | "failed";

const RESET_AFTER_MS = 2400;

export function SkillCommandExample({
  slug,
  command,
}: {
  slug: string;
  command?: string;
}) {
  const cmd = command ?? `npx @istmx/skills ${slug}`;
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    const copied = await copyText(cmd);
    setState(copied ? "copied" : "failed");
    timer.current = window.setTimeout(() => setState("idle"), RESET_AFTER_MS);
  };

  const label =
    state === "copied"
      ? "Copied"
      : state === "failed"
        ? "Select to copy"
        : "Copy";

  return (
    <div className="border-border bg-surface/50 my-6 flex items-center justify-between gap-4 rounded-lg border px-4 py-3 transition-colors focus-within:border-accent/50">
      <code className="text-foreground min-w-0 truncate font-mono text-xs sm:text-sm">
        {cmd}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy install command: ${cmd}`}
        className={`focus-visible:outline-accent inline-flex shrink-0 items-center gap-1.5 rounded-md px-1.5 py-1 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          state === "copied"
            ? "text-accent"
            : state === "failed"
              ? "text-muted"
              : "text-muted hover:text-accent"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 transition-colors">
          {state === "copied" ? (
            <IconCheck size={14} stroke={2} aria-hidden="true" />
          ) : state === "failed" ? (
            <IconAlertTriangle size={14} stroke={1.75} aria-hidden="true" />
          ) : (
            <IconCopy size={14} stroke={1.75} aria-hidden="true" />
          )}
          {label}
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied"
          ? "Install command copied to clipboard."
          : state === "failed"
            ? "Clipboard unavailable. Select the command to copy it."
            : ""}
      </span>
    </div>
  );
}
