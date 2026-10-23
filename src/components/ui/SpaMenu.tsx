"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import clsx from "clsx";
import type { SpaCategory } from "@/content/types";

/**
 * Treatment menu with one category open at a time, so the list fits one screen.
 * Every panel stays in the HTML (hidden, not removed) for search and no-JS readers.
 */
export function SpaMenu({ menu }: { menu: SpaCategory[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + menu.length) % menu.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-10">
      <div
        role="tablist"
        aria-label="Treatment categories"
        onKeyDown={onKey}
        className="flex min-w-0 gap-1 self-start max-md:-mx-4 max-md:overflow-x-auto max-md:px-4 max-md:[scrollbar-width:none] md:col-span-4 md:flex-col md:border-t md:border-ink/15"
      >
        {menu.map((cat, i) => (
          <button
            key={cat.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`spa-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`spa-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={clsx(
              "shrink-0 cursor-pointer text-left transition-colors duration-300",
              "max-md:inline-flex max-md:h-11 max-md:items-center max-md:rounded-full max-md:border max-md:px-4 max-md:whitespace-nowrap",
              "md:flex md:items-baseline md:justify-between md:gap-4 md:border-b md:border-ink/15 md:py-2.5 md:font-display md:text-2xl md:leading-tight md:font-light",
              i === active
                ? "max-md:border-ink max-md:bg-ink max-md:text-ivory md:text-gold-deep"
                : "max-md:border-ink/15 max-md:text-ink-soft hover:text-ink",
            )}
          >
            {cat.name}
            <span aria-hidden className="hidden text-base text-ink-soft md:inline">{cat.items.length}</span>
          </button>
        ))}
      </div>

      <div className="min-w-0 md:col-span-8">
        {menu.map((cat, i) => (
          <ul
            key={cat.name}
            id={`spa-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`spa-tab-${i}`}
            hidden={i !== active}
            className="border-t border-ink/15"
          >
            {cat.items.map((it) => (
              <li key={it.name} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-2 md:py-2.5">
                <span className="text-lg leading-snug">{it.name}</span>
                <span className="shrink-0 text-right text-ink-soft">
                  {it.duration}
                  {it.price && (
                    <>
                      {" "}· <span className="text-ink">{it.price}</span>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
