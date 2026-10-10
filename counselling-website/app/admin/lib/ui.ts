// Shared class strings. All motion uses the custom spring curve, never browser defaults.
const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]";
const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-light focus-visible:ring-offset-2 focus-visible:ring-offset-adm-bg";

export const btnPrimary = `inline-flex items-center justify-center gap-2 rounded-lg bg-sage px-3 py-2 text-base font-semibold text-adm-bg transition-all duration-300 ${ease} hover:bg-sage-light active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focus}`;
export const btnSecondary = `inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-adm-input px-3 py-2 text-base font-semibold text-white transition-all duration-300 ${ease} hover:bg-adm-hover active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focus}`;
export const btnSmall = `inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-adm-input px-3 py-2 text-sm font-semibold text-white transition-all duration-300 ${ease} hover:bg-adm-hover active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focus}`;
export const btnDanger = `inline-flex items-center justify-center gap-1 rounded-lg border border-rose-300/30 bg-rose-300/10 px-3 py-2 text-sm font-semibold text-rose-300 transition-all duration-300 ${ease} hover:bg-rose-300/20 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focus}`;
export const inputClass = `w-full rounded-lg border border-white/10 bg-adm-input px-3 py-2 text-base text-white placeholder:text-white/40 transition-all duration-300 ${ease} hover:bg-adm-hover focus-visible:border-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40`;
export const cardClass = "rounded-2xl border border-white/10 bg-adm-card";
export const rowHover = `transition-all duration-300 ${ease} hover:bg-adm-raised`;
export const linkFocus = focus;
