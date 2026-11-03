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
    <div className="divide-y divide-border border-y border-border">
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
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-[1.0625rem] font-medium text-charcoal transition-colors hover:text-brand-deep"
              >
                <span>{item.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-border text-brand group-hover:border-brand-soft"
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
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-text-muted">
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
