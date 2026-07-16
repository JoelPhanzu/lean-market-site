"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { CTAButton } from "./CTAButton";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "./LanguageContext";
import { content } from "@/lib/content";

export function Nav() {
  const { locale } = useLanguage();
  const t = content[locale].nav;
  const links = t.links;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("scroll-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/logo/lean-market-mark-navy.png"
            alt="Lean Market"
            width={34}
            height={34 * (463 / 765)}
            priority
            className="dark:hidden"
          />
          <Image
            src="/logo/lean-market-mark-gold.png"
            alt="Lean Market"
            width={34}
            height={34 * (463 / 765)}
            priority
            className="hidden dark:block"
          />
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-fg">
            Lean Market
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-fg-muted hover:text-fg transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
          <CTAButton variant="primary">{t.cta}</CTAButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center rounded-full p-2 text-fg hover:bg-surface-2 transition-colors"
          aria-label={open ? t.closeMenu : t.openMenu}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border bg-bg px-4 pb-6 pt-2 sm:px-6">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-fg-muted hover:bg-surface-2 hover:text-fg transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          <div className="mt-3">
            <CTAButton variant="primary" className="w-full">
              {t.cta}
            </CTAButton>
          </div>
        </div>
      )}
    </header>
  );
}
