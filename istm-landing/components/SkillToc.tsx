"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
}

export function SkillToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-12% 0px -65% 0px", threshold: 0 }
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="mt-7">
      <div className="text-muted/70 mb-2.5 font-mono text-[10px] tracking-[0.14em] uppercase">
        On This Page
      </div>
      <ul className="border-border space-y-1 border-l">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className="relative">
              {isActive && (
                <span
                  aria-hidden="true"
                  className="bg-accent absolute top-1 bottom-1 -left-[1px] w-[2px] rounded-full"
                />
              )}
              <a
                href={`#${item.id}`}
                className={`block py-1 pl-3 text-xs transition-colors ${
                  isActive
                    ? "text-accent font-medium"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
