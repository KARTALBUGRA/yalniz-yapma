"use client";

import { useI18n } from "@/lib/i18n";

const icons = ["<Ø¾ß", "<Ø¬ß", "<Øµß", "<Ø}ßş", "<ØÃß", "=Ø¼İş"];

export function UseCases() {
  const { t } = useI18n();

  return (
    <section id="use-cases" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {t.useCases.title}
          </h2>
          <p className="mt-3 text-lg text-ink-muted">{t.useCases.subtitle}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.useCases.items.map((item, index) => (
            <li
              key={item.title}
              className="group flex gap-4 rounded-2xl border border-brand-100/80 bg-white p-5 shadow-soft transition hover:border-brand-200"
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-2xl"
                aria-hidden
              >
                {icons[index % icons.length]}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

