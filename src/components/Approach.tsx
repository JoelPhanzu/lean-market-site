"use client";

import Image from "next/image";
import {
  Target,
  HandHeart,
  Robot,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

const icons = [Target, HandHeart, Robot, ShieldCheck];

export function Approach() {
  const { locale } = useLanguage();
  const t = content[locale].approach;

  return (
    <section id="approche" className="bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border lg:order-1">
            <Image
              src="/photos/approach-team-training.jpg"
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-fg sm:text-4xl">
              {t.title}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {t.points.map((p, i) => {
                const Icon = icons[i];
                return (
                  <div key={p.title}>
                    <Icon size={22} className="text-navy dark:text-gold" />
                    <h3 className="mt-3 font-display text-base font-semibold tracking-[-0.01em] text-fg">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                      {p.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
