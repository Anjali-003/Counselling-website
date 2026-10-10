import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Leaf } from "@phosphor-icons/react/dist/ssr";
import LoginForm from "./LoginForm";
import Reveal from "../Reveal";
import { linkFocus } from "../lib/ui";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <Reveal className="w-full max-w-md text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-adm-card text-sage-light">
          <Leaf size={24} weight="duotone" aria-hidden />
        </span>
        <h1 className="mx-auto mt-6 max-w-[680px] bg-[linear-gradient(to_right,#FFFFFF,#9B9B9B)] bg-clip-text text-4xl font-semibold text-balance text-transparent">
          Sign in to the admin panel
        </h1>
        <p className="mx-auto mt-3 max-w-[680px] text-base text-pretty text-white/60">
          Review appointment requests, confirm sessions and reply to messages from visitors.
        </p>
        <LoginForm />
        <Link href="/" className={`mt-6 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white/60 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-white ${linkFocus}`}>
          <ArrowLeft size={16} aria-hidden />
          Back to website
        </Link>
      </Reveal>
    </main>
  );
}
