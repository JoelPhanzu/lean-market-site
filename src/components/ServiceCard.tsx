"use client";

import { useId, useState } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import type { Service } from "@/lib/services";
import { iconMap } from "@/lib/iconMap";
import { CTAButton } from "./CTAButton";
import { UpsellChip } from "./UpsellChip";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

export function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const Icon = iconMap[service.icon];
  const { locale } = useLanguage();
  const t = content[locale].services;

  return (
    <div
      className={`flex flex-col rounded-2xl border p-6 sm:p-7 ${
        service.flagship
          ? "border-gold/60 bg-gradient-to-br from-navy-soft to-surface"
          : "border-border bg-surface"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-soft text-navy dark:text-gold">
          <Icon size={22} weight="regular" />
        </div>
        {service.flagship && (
          <span className="rounded-full bg-gold-soft px-2.5 py-1 text-[11px] font-semibold text-fg">
            {t.flagshipBadge}
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.01em] text-fg">
        {service.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-navy dark:text-gold">
        {service.tagline}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">
        {service.description}
      </p>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr] mt-4" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1.5 border-t border-border pt-4 text-sm text-fg-muted">
            {service.deliverables.map((d) => (
              <li key={d} className="flex gap-2">
                <span className="text-gold">•</span>
                {d}
              </li>
            ))}
          </ul>

          {service.upsells.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-medium text-fg-muted">
                {t.pairsWith}
              </p>
              <div className="mt-2 flex flex-wrap gap-2" id={panelId}>
                {service.upsells.map((id) => (
                  <UpsellChip key={id} serviceId={id} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <CTAButton serviceId={service.id} variant="primary">
          {service.action.label}
        </CTAButton>
        {service.secondaryAction && (
          <CTAButton serviceId={service.id} variant="secondary">
            {service.secondaryAction.label}
          </CTAButton>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-fg-muted hover:text-fg transition-colors"
        >
          {open ? t.showLess : t.showMore}
          <CaretDown
            size={14}
            weight="bold"
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </div>
  );
}
