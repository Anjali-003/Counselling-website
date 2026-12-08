/** Decorative line-art botanical sprig. Purely ornamental (aria-hidden). */
export default function Botanical({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" className={className} aria-hidden>
      <path d="M100 196C98 150 104 96 132 40" />
      <path d="M103 150c-22-6-38-22-44-46 22 4 38 20 44 46Z" />
      <path d="M104 150c18-10 30-28 30-52-18 10-30 28-30 52Z" />
      <path d="M108 112c-20-8-32-26-34-50 20 6 32 24 34 50Z" />
      <path d="M110 110c18-12 28-30 26-54-16 12-26 30-26 54Z" />
      <path d="M118 76c-16-10-24-26-22-46 16 8 24 26 22 46Z" />
      <path d="M121 72c14-10 22-26 18-44-14 10-20 26-18 44Z" />
      <path d="M130 42c-4-12 0-24 10-32 2 12-2 24-10 32Z" />
    </svg>
  );
}
