// Shared Tailwind class recipes for the public site (mirrors app/admin/lib/ui.ts).
// Colours and shadows live in app/globals.css; everything here composes them.
// Compose with template strings: `${btn.primary} w-full`.

const ease = "ease-calm";

/* Layout */
export const wrap = "mx-auto w-full max-w-[1152px] px-4 sm:px-6";
export const section = "py-20 lg:py-24";
/** Full-width white band that breaks up the grey page. */
export const band = "border-y border-line bg-surface";
/** Top of every page, below the navigation. */
export const heroTop = "pt-16 lg:pt-20";
/** Padding inside every card. */
export const cardPad = "p-6";
/** Two columns: a sticky heading on the left, content on the right. */
export const split = "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:gap-12";
export const stickyColumn = "lg:sticky lg:top-32 lg:self-start";

/* Typography */
export const display =
  "bg-linear-to-r from-black to-[#666666] bg-clip-text text-4xl font-bold leading-[1.15] tracking-[-0.03em] text-balance text-transparent lg:text-5xl";
export const h2 = "text-3xl font-bold leading-[1.2] tracking-[-0.025em] lg:text-4xl";
export const h3 = "text-xl font-semibold leading-snug tracking-[-0.01em]";
export const h4 = "text-base font-semibold leading-snug";
export const eyebrow = "text-sm font-semibold text-brand";
export const lead = "text-lg leading-[1.6] text-muted";
export const body = "leading-[1.6] text-body";
/** Secondary text inside cards. */
export const small = "leading-[1.6] text-muted";

/** Hero content: visible straight away, with a small staggered entrance. */
export const rise = "animate-rise motion-reduce:animate-none";

/* Buttons */
const btnShape = `group/btn inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-md border text-center font-semibold leading-tight transition-[background-color,border-color,color,transform] duration-500 ${ease} hover:-translate-y-0.5 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60`;
const btnBase = `${btnShape} px-6 py-3 text-base`;
const btnSmall = `${btnShape} px-5 py-2 text-base`;

const tone = {
  primary: "border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark",
  outline: "border-line bg-surface text-ink hover:border-rule hover:bg-canvas",
  onDeep: "border-white bg-white text-deep hover:bg-white/90",
  ghostOnDeep: "border-white/30 bg-transparent text-white hover:border-white/60 hover:bg-white/10",
};

export const btn = {
  primary: `${btnBase} ${tone.primary}`,
  outline: `${btnBase} ${tone.outline}`,
  onDeep: `${btnBase} ${tone.onDeep}`,
  ghostOnDeep: `${btnBase} ${tone.ghostOnDeep}`,
  /** Compact size for the navigation and footer. */
  primarySm: `${btnSmall} ${tone.primary}`,
  outlineSm: `${btnSmall} ${tone.outline}`,
};

const linkMotion = `[&>svg]:transition-transform [&>svg]:duration-500 [&>svg]:${ease} group-hover/card:[&>svg]:translate-x-1 hover:[&>svg]:translate-x-1`;
export const linkArrow = `inline-flex items-center gap-1.5 font-semibold text-brand transition-colors duration-500 ${ease} hover:text-brand-dark ${linkMotion}`;
export const textLink = `font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors duration-500 ${ease} hover:text-brand-dark hover:decoration-brand`;

/* Surfaces */
export const card = "rounded-card border border-line bg-surface shadow-card";
export const cardHover = `group/card transition-[transform,border-color,box-shadow] duration-500 ${ease} hover:-translate-y-1 hover:border-brand hover:shadow-card-hover`;
/** Numbered step card. */
export const stepCard = `${card} ${cardPad}`;
/** Square tile that holds a line icon or a step number. */
export const iconTile = "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand";
export const stepNumber = `${iconTile} font-semibold`;

/* Small parts */
export const chip = "rounded-full bg-brand-tint px-3 py-1 text-sm leading-snug text-brand-dark";
export const bullet = "mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand";

/* Forms */
export const formLabel = "mb-2 block text-base font-medium text-ink";
export const formInput = `block min-h-[42px] w-full appearance-none rounded-lg border border-rule bg-surface px-3.5 py-2.5 text-base leading-normal text-ink outline-none transition-[border-color,box-shadow] duration-500 ${ease} placeholder:text-muted hover:border-muted focus:border-brand focus:shadow-focus aria-invalid:border-danger`;
export const formTextarea = `${formInput} min-h-30 resize-y`;
export const formSelect = `${formInput} cursor-pointer truncate pr-9`;
export const formError = "mt-1.5 text-sm text-danger";
export const formHint = "mt-1.5 text-sm text-muted";
