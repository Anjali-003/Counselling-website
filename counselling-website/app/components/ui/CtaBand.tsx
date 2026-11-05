import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { bookingHref } from "../../lib/site";
import ChatButton from "../chat/ChatButton";
import Reveal from "./Reveal";
import { body, btn, btnArrow, card, h2, section, wrap } from "./styles";

/** Closing call to action, worded as the client's website.docx (Final Home-Page CTA). */
export default function CtaBand() {
  return (
    <section className={section}>
      <div className={wrap}>
        <Reveal className={`${card} px-6 py-12 text-center sm:px-12 sm:py-16`}>
          <h2 className={`${h2} mx-auto max-w-2xl text-ink`}>
            You Do Not Have to Work Through <span className="text-primary">Everything Alone</span>
          </h2>
          <p className={`${body} mx-auto mt-4 max-w-xl`}>
            Whether you are seeking counselling, relationship support, emotional wellbeing guidance or yoga, you can begin by talking to us.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={bookingHref()} className={btn.primary}>
              Book a Session
              <ArrowRightIcon size={16} className={btnArrow} aria-hidden />
            </Link>
            <ChatButton className={btn.outline} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
