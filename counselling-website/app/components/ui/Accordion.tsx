"use client";

import { useId, useState } from "react";
import { PlusIcon } from "@phosphor-icons/react";
import Pending from "./Pending";

type Item = { q: string; a: string };

/** Accessible accordion with smooth height animation (CSS grid-rows). */
export default function Accordion({ items, defaultOpen = null }: { items: Item[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <div className="divide-y divide-line rounded-card border border-line bg-surface px-5 shadow-card sm:px-7">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div key={item.q}>
            <h3 className="font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-medium text-ink transition-colors hover:text-primary"
              >
                <span>{item.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-calm ${
                    isOpen ? "rotate-45 border-ink bg-ink text-white" : "border-line-strong text-ink group-hover:border-ink"
                  }`}
                  aria-hidden
                >
                  <PlusIcon size={16} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows] duration-500 ease-calm motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 pr-12 leading-[1.7] text-muted">
                  <Pending value={item.a} fallback="Please get in touch and we will be happy to explain." />
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
