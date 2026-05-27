"use client";
import { useI18n } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Crown, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

const CAROUSEL_ITEMS = [
  {
    image: "/images/carousel/picnic.png",
    badge: "Samimi & Bütçe Dostu",
    title: "Hafta Sonu Pikniği",
    desc: "Doğayla iç içe, düşük bütçeli ve samimi. Çimlerde oturup kahve içecek kafa dengi bir arkadaş mı arıyorsunuz?"
  },
  {
    image: "/images/carousel/theater.png",
    badge: "Kültür & Sanat",
    title: "Tiyatro ve Sanat Gecesi",
    desc: "Aynı sanatsal zevkleri paylaştığınız insanlarla kültürel etkinliklerin tadını tek başınıza çıkarmayın."
  },
  {
    image: "/images/carousel/sports.png",
    badge: "Premium Spor",
    title: "Heyecanlı Bir Müsabaka",
    desc: "İster mahalledeki maça gidip kafa dağıtın, ister Wimbledon finalini en önden VIP izleyin. Tribündeki partneriniz hazır."
  },
  {
    image: "/images/carousel/concert.png",
    badge: "Eğlence & Müzik",
    title: "Unutulmaz Konserler",
    desc: "En sevdiğiniz sanatçının konserine tek gitmek zorunda değilsiniz. Eğlencenin ritmine birlikte ayak uydurun."
  },
  {
    image: "/images/carousel/dinner.png",
    badge: "Lüks & Gurme",
    title: "Şık Bir Akşam Yemeği",
    desc: "Özel kutlamalarınızda veya elit mekanlardaki akşam yemeklerinde size eşlik edecek kaliteli sohbetler ve unutulmaz anlar."
  }
];

export function BentoGrid() {
  const { t } = useI18n();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);

  return (
    <section className="py-16 md:py-24 bg-sand-50 relative overflow-hidden" id="features">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="text-center mb-16">
           <h2 className="text-4xl md:text-5xl font-display font-bold text-ink mb-6">{t.bento.title}</h2>
           <p className="text-lg text-ink-muted max-w-2xl mx-auto">{t.bento.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:gap-6 h-auto md:h-[600px]">
          
          {/* Main Trust Box -> Yaşam Tarzı Carousel */}
          <div 
            className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group shadow-sm border border-slate-200 min-h-[400px] md:min-h-full flex"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                src={CAROUSEL_ITEMS[currentIndex].image} 
                alt={CAROUSEL_ITEMS[currentIndex].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            
            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end z-10 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${currentIndex}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="bg-brand-500/90 backdrop-blur text-white text-xs font-bold px-4 py-1.5 rounded-full w-max mb-4">
                    {CAROUSEL_ITEMS[currentIndex].badge}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-3 leading-tight drop-shadow-md">
                    {CAROUSEL_ITEMS[currentIndex].title}
                  </h3>
                  <p className="text-white/90 max-w-md text-sm md:text-base leading-relaxed drop-shadow">
                    {CAROUSEL_ITEMS[currentIndex].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between z-20 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur text-white flex items-center justify-center hover:bg-brand-600 transition shadow-lg">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur text-white flex items-center justify-center hover:bg-brand-600 transition shadow-lg">
                <ChevronRight size={20} />
              </button>
            </div>
            
            {/* Dots */}
            <div className="absolute bottom-6 right-6 flex gap-2 z-20">
              {CAROUSEL_ITEMS.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? "w-8 bg-brand-400" : "bg-white/50 hover:bg-white"}`}
                  aria-label={`Slayt ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Premium Individual */}
          <div className="md:col-span-2 bg-gradient-to-br from-[#111827] to-[#1f2937] rounded-3xl p-8 shadow-sm border border-slate-700 flex flex-col justify-center text-white relative overflow-hidden group hover:scale-[1.02] transition-transform">
            <div className="absolute right-0 top-0 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h4 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Crown className="text-amber-400" size={24}/>
                {t.bento.premium.title}
              </h4>
              <p className="text-slate-300 text-sm max-w-sm">{t.bento.premium.desc}</p>
              
              <Link href="/#apply" className="inline-flex mt-6 items-center gap-2 text-amber-400 font-bold text-sm group-hover:text-amber-300 transition-colors">
                Hemen Başvur &rarr;
              </Link>
            </div>
          </div>

          {/* Subscription Community */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-center hover:border-brand-300 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <Users className="text-brand-500" size={32}/>
              <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full border border-brand-200">200 ₺ / Ay'dan Başlayan Fiyatlarla</span>
            </div>
            <h4 className="text-2xl font-bold text-ink mb-2">{t.bento.subscription.title}</h4>
            <p className="text-slate-600 text-sm max-w-sm">{t.bento.subscription.desc}</p>
            
            <Link href="/abonelik" className="inline-flex mt-6 items-center gap-2 text-brand-600 font-bold text-sm group-hover:text-brand-700 transition-colors">
              Etkinlikleri İncele &rarr;
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}
