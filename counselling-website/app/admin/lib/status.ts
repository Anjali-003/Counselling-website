export const STATUS_VALUES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const;
export type StatusValue = (typeof STATUS_VALUES)[number];

export function parseStatus(value?: string | null): StatusValue | undefined {
  return STATUS_VALUES.find((s) => s === value);
}

export const STATUS_META: Record<StatusValue, { label: string; pill: string }> = {
  PENDING: { label: "Pending", pill: "border-amber-300/30 bg-amber-300/10 text-amber-300" },
  CONFIRMED: { label: "Confirmed", pill: "border-sage/40 bg-sage/10 text-sage-light" },
  COMPLETED: { label: "Completed", pill: "border-sky-300/30 bg-sky-300/10 text-sky-300" },
  CANCELLED: { label: "Cancelled", pill: "border-rose-300/30 bg-rose-300/10 text-rose-300" },
};
