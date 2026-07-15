import {
  Globe,
  Megaphone,
  Fingerprint,
  MagnifyingGlass,
  Sparkle,
  NotePencil,
  Compass,
} from "@phosphor-icons/react/dist/ssr";
import type { Service } from "./services";

export const iconMap: Record<Service["icon"], typeof Globe> = {
  globe: Globe,
  megaphone: Megaphone,
  fingerprint: Fingerprint,
  "magnifying-glass": MagnifyingGlass,
  sparkle: Sparkle,
  notepad: NotePencil,
  compass: Compass,
};
