import {
  PlantIcon,
  HeartIcon,
  UsersThreeIcon,
  HandHeartIcon,
  LeafIcon,
  ButterflyIcon,
  SparkleIcon,
  LifebuoyIcon,
  PersonSimpleTaiChiIcon,
  MoonStarsIcon,
  WindIcon,
  WavesIcon,
  FlowerLotusIcon,
  SunIcon,
  FlowerIcon,
  UsersIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

/** Maps service slugs from app/lib/data.ts to refined line icons (replaces emoji). */
const serviceIcons: Record<string, Icon> = {
  individual: PlantIcon,
  relationship: HeartIcon,
  family: UsersThreeIcon,
  parenting: HandHeartIcon,
  stress: LeafIcon,
  "life-changes": ButterflyIcon,
  "personal-growth": SparkleIcon,
  rehabilitation: LifebuoyIcon,
  "individual-yoga": PersonSimpleTaiChiIcon,
  relaxation: MoonStarsIcon,
  breathing: WindIcon,
  "stress-management": WavesIcon,
  meditation: FlowerLotusIcon,
  "general-wellbeing": SunIcon,
  beginners: FlowerIcon,
  "older-adults": UsersIcon,
};

export function ServiceIcon({ slug, size = 22, className }: { slug: string; size?: number; className?: string }) {
  const I = serviceIcons[slug] ?? LeafIcon;
  return <I size={size} weight="light" className={className} aria-hidden />;
}

/** Soft circular badge around an icon. */
export function IconBadge({
  children,
  tone = "mist",
  size = "md",
}: {
  children: React.ReactNode;
  tone?: "mist" | "cream" | "white";
  size?: "sm" | "md" | "lg";
}) {
  const tones = {
    mist: "bg-butter text-brand",
    cream: "bg-cream text-brand-deep",
    white: "bg-paper text-brand-deep ring-1 ring-border",
  };
  const sizes = { sm: "h-10 w-10", md: "h-12 w-12", lg: "h-14 w-14" };
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full ${tones[tone]} ${sizes[size]}`}>
      {children}
    </span>
  );
}
