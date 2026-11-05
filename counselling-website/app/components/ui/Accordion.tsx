"use client";

import { useId, useState } from "react";
import { PlusIcon } from "@phosphor-icons/react";
import Pending from "./Pending";
import { card } from "./styles";

type Item = { q: string; a: string; pinned?: boolean };

const answer = "pb-5 pr-10 leading-[1.6] text-muted";

/** FAQ cards with a smooth height animation. A `pinned` item stays open: safety information is never hidden. */
export default function Accordion({ items, defaultOpen = null }: { items: Item[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        if (item.pinned) {
          return (
            <div key={item.q} className={`${card} px-5`}>
              <h3 className="py-4 font-semibold text-ink">{item.q}</h3>
              <p className={answer}>{item.a}</p>
            </div>
          );
        }

        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div key={item.q} className={`${card} px-5`}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-4 text-left font-semibold text-ink transition-colors duration-500 ease-calm hover:text-brand"
              >
                <span>{item.q}</span>
                <PlusIcon size={18} className={`shrink-0 text-brand transition-transform duration-500 ease-calm ${isOpen ? "rotate-45" : ""}`} aria-hidden />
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
                <p className={answer}>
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
