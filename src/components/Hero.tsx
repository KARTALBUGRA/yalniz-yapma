"use client";

import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { ConstellationBackground } from "./ConstellationBackground";
import { HeroAnimation } from "./HeroAnimation";

export function Hero({ isActive = true }: { isActive?: boolean }) {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <ConstellationBackground />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-amber-200/30 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
            {t.hero.badge}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.25rem]">
            {t.hero.title.split("").map((char, i) => (
              <motion.span 
                key={i} 
                initial={{opacity: 0, y: 10}} 
                animate={{opacity: 1, y: 0}} 
                transition={{delay: i * 0.03}}
              >
                {char}
              </motion.span>
            ))}
          </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4">
            <a
              href="/abonelik"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-8 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-brand-700 hover:scale-105"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href="#apply"
              className="inline-flex items-center justify-center rounded-full border-2 border-brand-200 bg-white px-8 py-3.5 text-sm font-bold text-brand-700 transition hover:border-brand-400 hover:bg-brand-50"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-brand-100 via-sand-100 to-amber-100 shadow-soft">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(14,165,233,0.15),transparent_50%)]" />
            <HeroAnimation isActive={isActive} />
          </div>
        </div>
      </div>
    </section>
  );
}
