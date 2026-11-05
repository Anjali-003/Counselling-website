"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { stickyColumn } from "../components/ui/styles";

type Item = { id: string; label: string };

/**
 * "Jump to a service" list. On wide screens it stays in view beside the services and marks the one being read;
 * on small screens it is a row that scrolls sideways.
 */
export default function ServiceIndex({ label, items }: { label: string; items: Item[] }) {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className={`min-w-0 ${stickyColumn}`}>
      <p className="text-[0.9375rem] font-medium text-ink">Jump to a service</p>
      <ul className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-line-strong lg:px-0 lg:pb-0">
        {items.map((item) => {
          const active = current === item.id;
          return (
            <li key={item.id} className="relative shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`block whitespace-nowrap rounded-full border px-4 py-2 text-[0.9375rem] leading-snug transition-colors duration-200 lg:whitespace-normal lg:rounded-none lg:border-0 lg:py-2 lg:pl-5 lg:pr-0 ${
                  active
                    ? "border-primary bg-primary text-white lg:bg-transparent lg:font-medium lg:text-primary"
                    : "border-line-strong text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </a>
              {active && (
                <motion.span
                  layoutId={`${label}-marker`}
                  transition={{ type: "spring", stiffness: 420, damping: 38 }}
                  className="absolute -left-px inset-y-1 hidden w-0.5 rounded-full bg-primary lg:block"
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
