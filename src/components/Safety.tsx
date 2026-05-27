"use client";

import { useI18n } from "@/lib/i18n";

export function Safety() {
  const { t } = useI18n();

  return (
    <section
      id="safety"
      className="scroll-mt-24 border-y border-brand-800/10 bg-brand-900 py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{t.safety.title}</h2>
          <p className="mt-3 text-lg text-brand-100">{t.safety.subtitle}</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.safety.points.map((point) => (
            <li
              key={point.title}
              className="rounded-2xl border border-brand-700/50 bg-brand-800/40 p-6 backdrop-blur-sm"
            >
              <h3 className="font-display text-xl font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-100">{point.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-10 rounded-xl border border-brand-600/50 bg-brand-800/60 px-4 py-3 text-center text-sm text-brand-100">
          {t.safety.disclaimer}
        </p>
      </div>
    </section>
  );
}
