"use client";

import { Check, Plus } from "@phosphor-icons/react/dist/ssr";
import { useSelection } from "./SelectionContext";
import { getServiceByIdLocalized } from "@/lib/services";
import { useLanguage } from "./LanguageContext";

export function UpsellChip({ serviceId }: { serviceId: string }) {
  const { isSelected, toggleService } = useSelection();
  const { locale } = useLanguage();
  const service = getServiceByIdLocalized(serviceId, locale);
  if (!service) return null;
  const active = isSelected(serviceId);

  return (
    <button
      type="button"
      onClick={() => toggleService(serviceId)}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? "border-gold bg-gold-soft text-fg"
          : "border-border text-fg-muted hover:border-navy hover:text-fg"
      }`}
    >
      {active ? <Check size={13} weight="bold" /> : <Plus size={13} weight="bold" />}
      {service.name}
    </button>
  );
}
