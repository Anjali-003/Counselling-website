// Shared Tailwind class recipes for the public site (mirrors app/admin/lib/ui.ts).
// The look: warm cream page, soft white cards, terracotta actions, sage accents.
// Compose with template strings: `${btn.primary} w-full`.

const ease = "ease-calm";

/* Layout */
export const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8";
/** The one gap between page sections: each section spaces itself from the one above; <main> closes the page. */
export const section = "pt-18 md:pt-24";
/** Top of every page, below the header. */
export const heroTop = "pt-14 md:pt-20";
/** Padding inside every card. */
export const cardPad = "p-6 sm:p-7";
/** Two columns: a sticky heading on the left, content on the right. */
export const split = "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:gap-12";
export const stickyColumn = "lg:sticky lg:top-28 lg:self-start";

/* Typography */
export const display = "font-serif text-[2.75rem] font-normal leading-[1.08] tracking-[-0.02em] sm:text-[3.5rem] lg:text-[4.25rem]";
export const h2 = "font-serif text-[2.125rem] font-normal leading-[1.15] tracking-[-0.015em] sm:text-[2.75rem]";
export const h3 = "font-serif text-[1.625rem] font-normal leading-[1.2] tracking-[-0.01em]";
export const h4 = "font-serif text-[1.3125rem] font-normal leading-[1.25]";
export const lead = "text-lg leading-[1.6] text-muted";
export const body = "leading-[1.65] text-muted";
/** Secondary text inside cards. */
export const small = "text-[0.9375rem] leading-[1.6] text-muted";

/** One-time entrance for hero content. Add a [animation-delay:…] to sequence it. */
export const rise = "animate-rise motion-reduce:animate-none";

/* Buttons */
const btnShape = `group/btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border text-center font-medium leading-tight transition-[background-color,border-color,color,transform] duration-200 ${ease} active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60`;
const btnBase = `${btnShape} min-h-12 px-7 py-3 text-base`;
const btnSmall = `${btnShape} min-h-10 px-5 py-2 text-[0.9375rem]`;

const tone = {
  primary: "border-terracotta bg-terracotta text-cream hover:border-terracotta-deep hover:bg-terracotta-deep",
  outline: "border-sage/50 bg-transparent text-primary hover:border-primary",
};

export const btn = {
  primary: `${btnBase} ${tone.primary}`,
  outline: `${btnBase} ${tone.outline}`,
  /** Compact size for the header and for repeated row actions. */
  primarySm: `${btnSmall} ${tone.primary}`,
  outlineSm: `${btnSmall} ${tone.outline}`,
};

export const linkArrow = `group/link inline-flex items-center gap-1.5 font-medium text-primary transition-all duration-200 ${ease} hover:gap-2.5 hover:text-primary-deep`;
export const textLink = "font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-deep hover:decoration-primary";

/* Surfaces */
export const card = "rounded-card border border-line bg-surface shadow-card";
/** Numbered step: a card with a terracotta top edge. */
export const stepCard = "rounded-card border border-line border-t-terracotta/50 bg-surface p-6 shadow-card sm:p-7";
export const stepNumber = "font-serif text-[1.75rem] italic leading-none text-terracotta/70";
export const cardHover = `transition-[border-color,box-shadow,transform] duration-300 ${ease} hover:-translate-y-0.5 hover:border-terracotta/40 hover:shadow-lift`;
const iconCircle = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full";
/** Counselling and general icons. */
export const iconWarm = `${iconCircle} bg-terracotta/10 text-terracotta`;
/** Yoga icons. */
export const iconSage = `${iconCircle} bg-sage/15 text-primary`;

/* Small parts */
export const chip = "rounded-full bg-sage/15 px-3 py-1 text-sm leading-snug text-primary";
export const bullet = "mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-amber";

/* Forms */
export const formLabel = "mb-2 block text-[0.9375rem] font-medium text-ink";
export const formInput = `block min-h-12 w-full appearance-none rounded-xl border border-line-strong bg-surface px-4 py-3 text-base leading-normal text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-subtle hover:border-subtle focus:border-primary focus:ring-4 focus:ring-primary/15 aria-invalid:border-danger aria-invalid:focus:ring-danger/15`;
export const formTextarea = `${formInput} min-h-30 resize-y`;
export const formSelect = `${formInput} cursor-pointer truncate pr-9`;
export const formError = "mt-1.5 text-sm text-danger";
export const formHint = "mt-1.5 text-sm text-muted";
