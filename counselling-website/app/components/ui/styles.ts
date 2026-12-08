// Shared Tailwind class recipes for the public site (mirrors app/admin/lib/ui.ts).
// Compose with template strings: `${btn.primary} w-full`.

const ease = "ease-calm";

/* Layout */
export const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const wrapNarrow = "mx-auto w-full max-w-[800px] px-5 sm:px-8";
export const section = "py-18 md:py-26";

/* Typography */
export const eyebrow =
  "inline-flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-brand before:h-px before:w-7 before:bg-current before:opacity-60 before:content-['']";
export const lead = "text-lg leading-relaxed text-text-muted";

/* Buttons */
const btnBase = `group/btn inline-flex min-h-11.5 cursor-pointer items-center justify-center gap-2 rounded-full border px-6.5 py-2.5 text-center text-[0.95rem] font-medium leading-tight transition-all duration-300 ${ease} active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60`;

export const btn = {
  primary: `${btnBase} border-brand bg-brand text-white shadow-button hover:border-brand-deep hover:bg-brand-deep hover:shadow-lift`,
  outline: `${btnBase} border-brand/45 bg-transparent text-brand-deep hover:border-brand hover:bg-brand-mist`,
  light: `${btnBase} border-ivory bg-ivory text-brand-deep hover:bg-paper`,
  butter: `${btnBase} border-butter bg-butter text-brand-deep hover:border-[#ffe97a] hover:bg-[#ffe97a]`,
  ghostLight: `${btnBase} border-white/45 bg-transparent text-white hover:border-white hover:bg-white/10`,
};
/** Add to an arrow icon inside a button for a subtle nudge on hover. */
export const btnArrow = `transition-transform duration-300 ${ease} group-hover/btn:translate-x-0.5`;

export const linkArrow = `group/link inline-flex items-center gap-1.5 font-medium text-brand transition-all duration-300 ${ease} hover:gap-2.5 hover:text-brand-deep`;

/* Surfaces */
export const card = "rounded-[1.25rem] border border-border bg-paper shadow-soft";
export const cardHover = `transition-[transform,box-shadow,border-color] duration-500 ${ease} hover:-translate-y-1 hover:border-brand-soft/50 hover:shadow-lift`;

/* Forms */
export const formLabel = "mb-2 block text-sm font-medium text-charcoal";
export const formInput = `block min-h-12 w-full appearance-none rounded-xl border border-border bg-paper px-4 py-3 font-sans text-base leading-normal text-charcoal outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#a39c90] hover:border-sand focus:border-brand focus:ring-4 focus:ring-brand-soft/20 aria-invalid:border-danger aria-invalid:focus:ring-danger/15`;
export const formTextarea = `${formInput} min-h-30 resize-y`;
export const formSelect = `${formInput} cursor-pointer pr-11`;
export const formError = "mt-1.5 text-[0.8125rem] text-danger";
export const formHint = "mt-1.5 text-[0.8125rem] text-text-muted";

/* Decorative surface gradient for warm sections */
export const grain =
  "bg-cream bg-[radial-gradient(1100px_620px_at_88%_-12%,rgb(255_241_166/0.85),transparent_62%),radial-gradient(800px_520px_at_-8%_112%,rgb(168_112_95/0.20),transparent_62%),linear-gradient(180deg,#fbf0dc_0%,#fff8ea_100%)]";
