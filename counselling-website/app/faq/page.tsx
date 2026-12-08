import Link from "next/link";
import { ArrowRightIcon, ChatCircleDotsIcon } from "@phosphor-icons/react/dist/ssr";
import { faqs } from "../lib/data";
import Accordion from "../components/ui/Accordion";
import PageHero from "../components/ui/PageHero";
import { btn, btnArrow, card, linkArrow, section, wrap } from "../components/ui/styles";

export const metadata = { title: "FAQ – HRLLEKHA CREATIONS" };

export default function FAQPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "FAQ" }]}
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        intro="We have gathered answers to some common questions. If you don't see what you need, please get in touch."
      />

      <section className={section}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16`}>
          <Accordion items={faqs} defaultOpen={0} />

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className={`${card} bg-cream p-7 sm:p-8`}>
              <ChatCircleDotsIcon size={32} weight="light" className="text-brand" aria-hidden />
              <h2 className="mt-5 text-2xl font-medium text-charcoal">Still have questions?</h2>
              <p className="mt-3 leading-relaxed text-text-muted">
                We are happy to answer any questions before you decide to book. Reach out at any time.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <Link href="/contact" className={btn.primary}>
                  Get in Touch <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
                </Link>
                <Link href="/how-it-works" className={`${linkArrow} justify-center py-2 text-[0.92rem]`}>
                  How it works <ArrowRightIcon size={15} aria-hidden />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
