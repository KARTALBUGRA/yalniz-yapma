"use client";

import { useI18n } from "@/lib/i18n";

export function HowItWorks() {
  const { t } = useI18n();

  return (
    <section id="how" className="scroll-mt-24 border-t border-brand-100/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {t.how.title}
          </h2>
          <p className="mt-3 text-lg text-ink-muted">{t.how.subtitle}</p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.how.steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-sand-200 bg-sand-50 p-6 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span
                className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 font-display text-lg font-semibold text-white"
                aria-hidden
              >
                {index + 1}
              </span>
              <h3 className="font-display text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
