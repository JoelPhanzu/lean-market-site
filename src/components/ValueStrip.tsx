"use client";

import { Compass, ClockCountdown, UserFocus } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

const icons = [Compass, ClockCountdown, UserFocus];

export function ValueStrip() {
  const { locale } = useLanguage();
  const items = content[locale].valueStrip;

  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div key={item.title} className="flex gap-3.5">
                <Icon
                  size={22}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-navy dark:text-gold"
                />
                <div>
                  <p className="text-sm font-semibold text-fg">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
