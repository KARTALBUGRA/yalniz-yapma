"use client";

import { useI18n } from "@/lib/i18n";

export function Faq() {
  const { t } = useI18n();

  return (
    <section id="faq" className="scroll-mt-24 border-t border-brand-100/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          {t.faq.title}
        </h2>

        <div className="mt-10 divide-y divide-sand-200">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer list-none font-medium text-ink transition group-open:text-brand-700">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span
                    className="text-brand-500 transition group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
