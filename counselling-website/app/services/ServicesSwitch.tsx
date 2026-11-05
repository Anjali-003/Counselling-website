"use client";

import { useEffect, useState } from "react";
import { CaretDownIcon, ChatsCircleIcon, PersonSimpleTaiChiIcon } from "@phosphor-icons/react";
import { card, cardHover, h3, rise, small, wrap } from "../components/ui/styles";
import { counsellingServices } from "./counselling/counsellingContent";
import { clearHash, goToHash, takeQuiet, useHash } from "./useHash";
import { yogaServices } from "./yoga/yogaContent";

type Tab = "counselling" | "yoga";

const cards = [
  {
    id: "counselling" as Tab,
    icon: ChatsCircleIcon,
    title: "Counselling Services",
    desc: "Professional and respectful support for emotional wellbeing, relationships, family concerns, stress, adjustment and personal growth.",
    cta: "Explore Counselling",
  },
  {
    id: "yoga" as Tab,
    icon: PersonSimpleTaiChiIcon,
    title: "Yoga & Wellbeing",
    desc: "Yoga, breathing, relaxation and mindfulness-based wellbeing support designed to promote balance, flexibility and general wellbeing.",
    cta: "Explore Yoga",
  },
];

const counsellingIds = new Set(["counselling", ...counsellingServices.map((s) => s.slug)]);
const yogaIds = new Set(["yoga", "yoga-styles", ...yogaServices.flatMap((s) => [s.slug, ...(s.aliases ?? [])])]);

const tabFor = (hash: string): Tab | null => (yogaIds.has(hash) ? "yoga" : counsellingIds.has(hash) ? "counselling" : null);

/** Two cards, Counselling and Yoga. Choosing one opens its details below; both stay in the page for search engines. */
export default function ServicesSwitch({ counselling, yoga }: { counselling: React.ReactNode; yoga: React.ReactNode }) {
  const hash = useHash();
  const [open, setOpen] = useState<Tab | null>(null);

  // Hashes that belong to neither card (such as #how-it-works) leave the open details alone.
  const wanted = tabFor(hash);
  if (wanted && wanted !== open) setOpen(wanted);

  // Keep the cards in view above the details; a link to one yoga service goes straight to it.
  useEffect(() => {
    if (takeQuiet() || !tabFor(hash)) return;
    const toCards = counsellingIds.has(hash) || hash === "yoga";
    document.getElementById(toCards ? "service-cards" : hash)?.scrollIntoView();
  }, [hash]);

  function choose(id: Tab) {
    if (open === id) {
      clearHash();
      setOpen(null);
    } else {
      goToHash(id);
    }
  }

  return (
    <>
      <section id="service-cards" className={`${wrap} scroll-mt-28 pt-10`}>
        <div className="grid gap-5 lg:grid-cols-2">
          {cards.map((c) => {
            const active = open === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => choose(c.id)}
                aria-expanded={active}
                aria-controls={`${c.id}-details`}
                className={`${card} ${cardHover} grid cursor-pointer items-center gap-6 p-6 text-left sm:grid-cols-[9rem_minmax(0,1fr)] sm:p-8 ${active ? "ring-2 ring-primary" : ""}`}
              >
                <span className="flex aspect-square w-28 items-center justify-center rounded-2xl bg-primary text-white sm:w-full">
                  <c.icon size={64} weight="duotone" aria-hidden />
                </span>
                <span className="block">
                  <span className={`${h3} block text-ink sm:text-2xl`}>{c.title}</span>
                  <span className={`${small} mt-2 block`}>{c.desc}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-primary">
                    {c.cta}
                    <CaretDownIcon size={15} className={`transition-transform duration-300 ease-calm ${active ? "rotate-180" : ""}`} aria-hidden />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div id="counselling-details" hidden={open !== "counselling"} className={rise}>
        {counselling}
      </div>
      <div id="yoga-details" hidden={open !== "yoga"} className={rise}>
        {yoga}
      </div>
    </>
  );
}
