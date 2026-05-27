"use client";

import { BRAND_DISPLAY, BRAND_LEGAL } from "@/content/translations";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-100 bg-sand-100 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold text-ink">{BRAND_DISPLAY}</p>
            <p className="mt-2 max-w-md text-sm text-ink-muted">{t.footer.tagline}</p>
          </div>
          <p className="max-w-sm text-xs text-ink-muted">{t.footer.serviceNote}</p>
        </div>
        <p className="mt-8 text-center text-xs text-ink-muted sm:text-left">
          © {year} {BRAND_LEGAL}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

