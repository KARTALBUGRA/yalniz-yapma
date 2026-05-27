"use client";

import { locales, type Locale } from "@/content/translations";
import { useI18n } from "@/lib/i18n";

const labels: Record<Locale, string> = { tr: "TR", en: "EN" };

export function LangSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div
      className="inline-flex rounded-full border border-brand-200/80 bg-white/80 p-0.5 shadow-sm backdrop-blur-sm"
      role="group"
      aria-label="Language"
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={`min-w-[2.5rem] rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors ${
            locale === code
              ? "bg-brand-600 text-white"
              : "text-ink-muted hover:text-brand-700"
          }`}
          aria-pressed={locale === code}
        >
          {labels[code]}
        </button>
      ))}
    </div>
  );
}
