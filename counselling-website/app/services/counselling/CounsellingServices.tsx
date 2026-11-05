"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ServiceIcon } from "../../components/ui/icons";
import { card, split, stickyColumn, wrap } from "../../components/ui/styles";
import { selectQuietly, useHash } from "../useHash";
import { counsellingServices } from "./counsellingContent";
import ServiceDetail from "./ServiceDetail";

/** Section A of the Services page: pick a service on the left, read it on the right. */
export default function CounsellingServices() {
  const hash = useHash();
  const [current, setCurrent] = useState(counsellingServices[0].slug);

  if (hash !== current && counsellingServices.some((s) => s.slug === hash)) setCurrent(hash);

  return (
    <section id="counselling" className="scroll-mt-28 pt-8">
      <div className={wrap}>
        <div className={split}>
          <nav aria-label="Counselling services" className={`min-w-0 ${stickyColumn}`}>
            <p className="text-[0.9375rem] font-medium text-ink">Jump to a service</p>
            <ul className={`-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:p-2 lg:rounded-card lg:border lg:border-line lg:bg-surface lg:shadow-card`}>
              {counsellingServices.map((s) => {
                const active = s.slug === current;
                return (
                  <li key={s.slug} className="relative shrink-0">
                    {active && (
                      <motion.span
                        layoutId="counselling-active"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                        className="absolute inset-0 rounded-full bg-primary lg:rounded-xl"
                        aria-hidden
                      />
                    )}
                    <a
                      href={`#${s.slug}`}
                      aria-current={active ? "true" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        selectQuietly(s.slug);
                      }}
                      className={`relative flex items-center gap-3 whitespace-nowrap rounded-full border px-4 py-2 text-[0.9375rem] leading-snug transition-colors duration-200 lg:whitespace-normal lg:rounded-xl lg:border-0 lg:px-3 lg:py-2.5 ${
                        active ? "border-transparent font-medium text-white" : "border-line-strong text-muted hover:text-ink lg:hover:bg-canvas"
                      }`}
                    >
                      <ServiceIcon slug={s.slug} size={20} className="hidden shrink-0 lg:block" />
                      {s.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={`${card} min-w-0 p-6 sm:p-9 lg:min-h-[30rem]`}>
            {counsellingServices.map((s) => (
              <ServiceDetail key={s.slug} service={s} active={s.slug === current} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
