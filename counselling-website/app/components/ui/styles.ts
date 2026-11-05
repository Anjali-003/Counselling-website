// Shared Tailwind class recipes for the public site (mirrors app/admin/lib/ui.ts).
// The look comes from restraint: one neutral page colour, one white card, one accent used in small doses.
// Compose with template strings: `${btn.primary} w-full`.

const ease = "ease-calm";

/* Layout */
export const wrap = "mx-auto w-full max-w-[1152px] px-4 sm:px-6";
export const section = "py-14 md:py-20";
/** Two columns: a sticky heading on the left, content on the right. */
export const split = "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:gap-12";
export const stickyColumn = "lg:sticky lg:top-28 lg:self-start";

/* Typography */
export const display = "text-[2.5rem] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-5xl lg:text-[3.75rem]";
export const h2 = "text-[1.875rem] font-semibold leading-[1.2] tracking-[-0.015em] sm:text-4xl";
export const h3 = "text-xl font-semibold leading-snug tracking-[-0.01em]";
export const h4 = "text-[1.0625rem] font-semibold leading-snug";
export const lead = "text-lg leading-[1.6] text-muted";
export const body = "leading-[1.65] text-muted";
/** Secondary text inside cards. */
export const small = "text-[0.9375rem] leading-[1.6] text-muted";

/** One-time entrance for hero content. Add a [animation-delay:…] to sequence it. */
export const rise = "animate-rise motion-reduce:animate-none";

/* Buttons */
const btnShape = `group/btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border text-center font-medium leading-tight transition-[background-color,border-color,color,transform] duration-200 ${ease} active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60`;
const btnBase = `${btnShape} min-h-12 px-8 py-3 text-base`;
const btnSmall = `${btnShape} min-h-10 px-5 py-2 text-[0.9375rem]`;

const tone = {
  primary: "border-ink bg-ink text-white hover:bg-ink/85",
  outline: "border-ink/45 bg-transparent text-ink hover:border-ink hover:bg-surface",
};

export const btn = {
  primary: `${btnBase} ${tone.primary}`,
  outline: `${btnBase} ${tone.outline}`,
  /** Compact size for the header and for repeated row actions. */
  primarySm: `${btnSmall} ${tone.primary}`,
  outlineSm: `${btnSmall} ${tone.outline}`,
};
/** Add to an arrow icon inside a button for a subtle nudge on hover. */
export const btnArrow = `transition-transform duration-200 ${ease} group-hover/btn:translate-x-0.5`;

export const linkArrow = `group/link inline-flex items-center gap-1.5 font-medium text-primary transition-all duration-200 ${ease} hover:gap-2.5 hover:text-primary-deep`;
export const textLink = "font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-deep hover:decoration-primary";

/* Surfaces */
export const card = "rounded-card border border-line bg-surface shadow-card";
export const cardHover = `transition-[transform,box-shadow] duration-300 ${ease} hover:-translate-y-1 hover:shadow-lift`;
/** Small rounded square that holds an icon. */
export const iconTile = "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white";

/* Small parts */
export const chip = "rounded-full bg-tint px-3.5 py-1.5 text-sm font-medium leading-snug text-primary-deep";
export const bullet = "mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary";

/* Forms */
export const formLabel = "mb-2 block text-[0.9375rem] font-medium text-ink";
export const formInput = `block min-h-12 w-full appearance-none rounded-xl border border-line-strong bg-surface px-4 py-3 text-base leading-normal text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-subtle hover:border-subtle focus:border-primary focus:ring-4 focus:ring-primary/15 aria-invalid:border-danger aria-invalid:focus:ring-danger/15`;
export const formTextarea = `${formInput} min-h-30 resize-y`;
export const formSelect = `${formInput} cursor-pointer pr-11`;
export const formError = "mt-1.5 text-sm text-danger";
export const formHint = "mt-1.5 text-sm text-muted";
