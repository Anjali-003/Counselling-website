"use client";
import { useActionState, useState } from "react";
import { Lock, Warning } from "@phosphor-icons/react";
import { login, type LoginState } from "../actions";
import { btnPrimary, inputClass } from "../lib/ui";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, { error: null });
  const [clientError, setClientError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      e.preventDefault();
      setClientError("Enter a valid email address.");
    } else if (!password) {
      e.preventDefault();
      setClientError("Enter your password.");
    } else {
      setClientError(null);
    }
  }

  const error = clientError ?? state.error;

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-adm-card p-6 text-left">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">Email address</label>
        <input id="email" name="email" type="email" autoComplete="username" required className={inputClass} placeholder="Enter your Email Here" aria-invalid={Boolean(error)} />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium text-white">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={inputClass} aria-invalid={Boolean(error)} />
      </div>

      {error && (
        <p role="alert" className="flex items-start gap-2 rounded-lg border border-rose-300/30 bg-rose-300/10 p-3 text-sm text-rose-300">
          <Warning size={20} className="shrink-0" aria-hidden />
          <span>{error}</span>
        </p>
      )}

      <button type="submit" disabled={pending} className={btnPrimary}>
        <Lock size={20} weight="bold" aria-hidden />
        {pending ? "Signing in" : "Sign in"}
      </button>
    </form>
  );
}
