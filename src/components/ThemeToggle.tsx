"use client";

import { Sun, Moon, Desktop } from "@phosphor-icons/react/dist/ssr";
import { useTheme, type ThemeChoice } from "./ThemeContext";
import { useLanguage } from "./LanguageContext";

const LABELS: Record<"fr" | "en", Record<ThemeChoice, string>> = {
  fr: { light: "Clair", dark: "Sombre", system: "Système" },
  en: { light: "Light", dark: "Dark", system: "System" },
};

const OPTIONS: { value: ThemeChoice; icon: typeof Sun }[] = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Desktop },
];

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { locale } = useLanguage();
  const labels = LABELS[locale];

  return (
    <div
      role="radiogroup"
      aria-label={locale === "fr" ? "Thème" : "Theme"}
      className={`inline-flex items-center gap-0.5 rounded-full border border-border bg-surface p-0.5 ${className}`}
    >
      {OPTIONS.map(({ value, icon: Icon }) => {
        const label = labels[value];
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
              active
                ? "bg-navy text-white dark:bg-gold dark:text-navy-deep"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            <Icon size={14} weight={active ? "bold" : "regular"} />
          </button>
        );
      })}
    </div>
  );
}
