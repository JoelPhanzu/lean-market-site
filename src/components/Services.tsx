"use client";

import { getServicesByLocale } from "@/lib/services";
import { ServiceCard } from "./ServiceCard";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

export function Services() {
  const { locale } = useLanguage();
  const t = content[locale].services;
  const services = getServicesByLocale(locale);
  const flagship = services.filter((s) => s.flagship);
  const rest = services.filter((s) => !s.flagship);

  return (
    <section id="services" className="bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-navy dark:text-gold">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-fg sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            {t.paragraph}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {flagship.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
