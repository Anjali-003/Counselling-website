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
