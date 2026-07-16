"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

export function Footer() {
  const { locale } = useLanguage();
  const t = content[locale].footer;
  const columns = [
    { title: t.servicesTitle, links: t.servicesLinks },
    { title: t.agencyTitle, links: t.agencyLinks },
  ];

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image
              src="/logo/lean-market-navy.png"
              alt="Lean Market, l'innovation dans la vente"
              width={220}
              height={220 * (746 / 1377)}
              className="dark:hidden"
            />
            <Image
              src="/logo/lean-market-gold.png"
              alt="Lean Market, l'innovation dans la vente"
              width={220}
              height={220 * (746 / 1377)}
              className="hidden dark:block"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              {t.description}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-fg">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-fg-muted hover:text-fg transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Lean Market. {t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
