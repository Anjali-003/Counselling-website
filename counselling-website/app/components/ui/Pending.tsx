/**
 * Renders content that the practice has not supplied yet.
 * - Visitors (production) see a graceful `fallback` line, or nothing.
 * - In development the original "[CONTENT NEEDED: …]" note is shown in a
 *   dashed box so the owner can see exactly what is missing.
 */
export const isPending = (v: string | null | undefined) => !v || v.trim().startsWith("[CONTENT NEEDED");

export default function Pending({
  value,
  note,
  fallback,
  className = "",
}: {
  /** The real value, or a "[CONTENT NEEDED…]" string, or null */
  value?: string | null;
  /** What is missing — used when `value` is null */
  note?: string;
  /** Text shown to visitors in production while content is pending */
  fallback?: React.ReactNode;
  className?: string;
}) {
  if (!isPending(value)) return <span className={className}>{value}</span>;

  const label = value ?? `[CONTENT NEEDED: ${note ?? "content"}]`;

  if (process.env.NODE_ENV !== "production") {
    return (
      <span
        className={`inline-block rounded-md border border-dashed border-clay/60 bg-cream/70 px-2 py-0.5 text-[0.85em] text-warm-brown ${className}`}
        data-content-needed={label}
      >
        {label}
      </span>
    );
  }

  if (!fallback) return null;
  return (
    <span className={className} data-content-needed={label}>
      {fallback}
    </span>
  );
}
