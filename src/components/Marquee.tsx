"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";

const ACTIVITIES = [
  { id: 1, src: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800", alt: "Tennis" },
  { id: 2, src: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=800", alt: "Cinema" },
  { id: 3, src: "https://images.unsplash.com/photo-1540039155732-d68a98711463?auto=format&fit=crop&q=80&w=800", alt: "Concert" },
  { id: 4, src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", alt: "Dining" },
  { id: 5, src: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&q=80&w=800", alt: "Running" },
  { id: 6, src: "https://images.unsplash.com/photo-1518998053401-a41408ff3dc5?auto=format&fit=crop&q=80&w=800", alt: "Museum" },
];

export function Marquee() {
  const { t } = useI18n();
  const tm = t.marquee;

  return (
    <section className="py-24 bg-brand-900 overflow-hidden text-white">
      <div className="max-w-4xl mx-auto px-6 text-center mb-16">
        <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-6">
          {tm.title}
        </h2>
        <p className="text-xl text-brand-200">
          {tm.subtitle}
        </p>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee flex gap-6 px-3 whitespace-nowrap">
          {/* Double the items for seamless looping */}
          {[...ACTIVITIES, ...ACTIVITIES].map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="relative w-72 h-48 md:w-96 md:h-64 rounded-2xl overflow-hidden flex-shrink-0 transition-transform duration-500 hover:scale-[1.02]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 288px, 384px"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
