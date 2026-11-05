import Link from "next/link";
import { bookingHref } from "../../lib/site";
import ChatButton from "../chat/ChatButton";
import Reveal from "./Reveal";
import { btn, h2, section, wrap } from "./styles";

/** Closing call to action, worded as the client's website.docx (Final Home-Page CTA). */
export default function CtaBand() {
  return (
    <section className={section}>
      <div className={wrap}>
        <Reveal className="rounded-3xl bg-deep px-6 py-14 text-center sm:px-12 sm:py-16">
          <h2 className={`${h2} mx-auto max-w-2xl text-white`}>You Do Not Have to Work Through Everything Alone</h2>
          <p className="mx-auto mt-4 max-w-xl leading-[1.6] text-white/70">
            Whether you are seeking counselling, relationship support, emotional wellbeing guidance or yoga, you can begin by talking to us.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={bookingHref()} className={btn.onDeep}>
              Book a Session
            </Link>
            <ChatButton className={btn.ghostOnDeep} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
