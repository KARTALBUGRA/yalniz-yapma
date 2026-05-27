"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Users, Star, ArrowRight, Quote, Shield, Zap, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// KONSEPT 1: PREMIUM YAŞAM TARZI (GÖRSEL BENTO)
function BentoConcept1() {
  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 h-auto md:h-[500px]">
      
      {/* Sol Büyük Kart - Yaşam Tarzı */}
      <div className="relative rounded-3xl overflow-hidden group cursor-pointer shadow-xl border border-slate-200 min-h-[300px]">
        <img 
          src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800" 
          alt="Premium Dinner"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <div className="bg-brand-500/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full w-max mb-3">
            Topluluk
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-2 leading-tight">
            Sıradan Hafta Sonlarına <br/>Veda Edin
          </h3>
          <p className="text-white/80 max-w-sm">
            Seçkin üyelerimizle elit mekanlarda unutulmaz anılar biriktirin.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Sağ Üst - Premium VIP */}
        <div className="relative flex-1 rounded-3xl overflow-hidden bg-gradient-to-br from-[#111827] to-[#1f2937] p-8 shadow-xl border border-slate-700 group cursor-pointer flex flex-col justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(251,191,36,0.15),transparent_50%)]" />
          <div className="absolute top-4 right-4 animate-pulse">
            <Sparkles className="text-amber-400" size={24} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-display font-bold text-white mb-2 flex items-center gap-2">
              <Star className="text-amber-400 fill-amber-400" size={24} />
              Bireysel Premium
            </h3>
            <p className="text-slate-400 text-sm mb-4">Senin seçtiğin mekan, senin kuralların. Sadece sana özel etkinlik partneri.</p>
            <div className="w-12 h-12 rounded-full border border-amber-500/50 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
              <ArrowRight className="text-amber-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Sağ Alt - Sosyal Sayaç */}
        <div className="relative flex-1 rounded-3xl overflow-hidden bg-white p-8 shadow-xl border border-brand-100 group cursor-pointer flex flex-col justify-center">
          <div className="absolute right-0 bottom-0 opacity-5">
            <Users size={120} />
          </div>
          <h3 className="text-xl font-bold text-ink mb-1">Sosyal Kulüp</h3>
          <p className="text-ink-muted text-sm mb-6">Aylık abonelikle her hafta yeni etkinlikler.</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-brand-50 rounded-2xl p-4">
              <div className="text-3xl font-display font-bold text-brand-600 mb-1">14</div>
              <div className="text-xs text-brand-800 font-medium">Bu Hafta Etkinlik</div>
            </div>
            <div className="bg-sky-50 rounded-2xl p-4">
              <div className="text-3xl font-display font-bold text-sky-600 mb-1">56</div>
              <div className="text-xs text-sky-800 font-medium">Yeni Eşleşme</div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}

// KONSEPT 2: GÜVEN VE YORUM DUVARI (SOCIAL PROOF)
function BentoConcept2() {
  const reviews = [
    { name: "Ayşe K.", text: "Yıllardır İstanbul'dayım ama bu kadar kaliteli insanlarla ilk defa tiyatroya gittim. Şahane bir sistem.", rate: 5 },
    { name: "Caner T.", text: "Başta çekinmiştim ama kimlik onayı olması içimi çok rahatlattı. Premium eşlikçi tam bir profesyoneldi.", rate: 5 },
    { name: "Melis S.", text: "Arkadaş grubum dağılmıştı, şimdi her cuma yepyeni insanlarla kokteyl atölyesindeyim!", rate: 4.5 },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto bg-gradient-to-br from-slate-900 to-ink rounded-3xl overflow-hidden shadow-2xl p-8 md:p-12 relative h-auto md:h-[500px] flex flex-col md:flex-row items-center gap-8">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      
      {/* Sol - Skor */}
      <div className="flex-1 z-10 text-center md:text-left">
        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-emerald-500/30">
          <ShieldCheck size={18} />
          %100 Kimlik Doğrulamalı
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
          Güveniniz <br/><span className="text-brand-400">Önceliğimizdir</span>
        </h2>
        <p className="text-slate-400 text-lg mb-8 max-w-sm">
          Platformumuzdaki her üye özel mülakattan ve güvenlik taramasından geçer. Sıfır risk, maksimum keyif.
        </p>
        <div className="flex items-center gap-4 justify-center md:justify-start">
          <div className="flex text-amber-400">
            {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={24} />)}
          </div>
          <span className="text-white font-bold text-xl">4.9 / 5</span>
        </div>
      </div>

      {/* Sağ - Yorum Kartları */}
      <div className="flex-1 w-full relative h-[300px] md:h-full flex flex-col gap-4 z-10 justify-center">
        {reviews.map((review, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.2 }}
            className={`bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-xl w-full max-w-md ${idx % 2 === 1 ? 'md:ml-auto' : ''}`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-white font-bold">{review.name}</span>
              <div className="flex text-amber-400">
                <Star fill="currentColor" size={12} />
                <Star fill="currentColor" size={12} />
                <Star fill="currentColor" size={12} />
                <Star fill="currentColor" size={12} />
                <Star fill="currentColor" size={12} />
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              "{review.text}"
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// KONSEPT 3: YOLCULUK / ZAMAN ÇİZELGESİ (INTERACTIVE TIMELINE)
function BentoConcept3() {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 p-8 md:p-16 h-auto md:h-[500px]">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">Mükemmel Deneyime 3 Adım</h2>
        <p className="text-ink-muted">Basit, şeffaf ve %100 güvenli sürecimiz nasıl işliyor?</p>
      </div>

      <div className="relative flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
        {/* Arka Çizgi */}
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2" />
        <div className="hidden md:block absolute top-1/2 left-0 right-1/3 h-1 bg-gradient-to-r from-brand-500 to-amber-400 -translate-y-1/2" />

        {/* Adım 1 */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] group">
          <div className="w-16 h-16 bg-brand-100 border-4 border-white rounded-full flex items-center justify-center text-brand-600 shadow-md mb-4 group-hover:scale-110 transition-transform">
            <Shield size={24} />
          </div>
          <h3 className="font-bold text-ink mb-2">Başvuru & Mülakat</h3>
          <p className="text-xs text-slate-500">Kısa bir form doldurursunuz ve ekibimiz profili onaylar.</p>
        </div>

        {/* Adım 2 */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] group">
          <div className="w-16 h-16 bg-amber-100 border-4 border-white rounded-full flex items-center justify-center text-amber-600 shadow-md mb-4 group-hover:scale-110 transition-transform">
            <Zap size={24} />
          </div>
          <h3 className="font-bold text-ink mb-2">Akıllı Eşleşme</h3>
          <p className="text-xs text-slate-500">Hobilerinize ve karakterinize en uygun etkinlik veya kişi seçilir.</p>
        </div>

        {/* Adım 3 */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-[200px] group opacity-60 hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 bg-slate-100 border-4 border-white rounded-full flex items-center justify-center text-slate-400 shadow-md mb-4">
            <Sparkles size={24} />
          </div>
          <h3 className="font-bold text-ink mb-2">Unutulmaz Deneyim</h3>
          <p className="text-xs text-slate-500">Seçkin gruplarla veya size özel partnerinizle keyfini çıkarın.</p>
        </div>
      </div>
    </div>
  );
}

export default function BentoConceptsPreview() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-ink">Bento Grid (Özellikler) Testi</h1>
            <p className="text-ink-muted mt-2">Ana sayfadaki boş "Özellikler" alanı için 3 farklı tasarım konsepti.</p>
          </div>
          <Link href="/" className="px-6 py-2 bg-slate-200 text-slate-700 font-bold rounded-full hover:bg-slate-300 transition">
            Ana Sayfaya Dön
          </Link>
        </div>

        <div className="flex bg-white p-2 rounded-2xl shadow-sm mb-12 overflow-x-auto">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              onClick={() => setActiveTab(num)}
              className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm sm:text-base whitespace-nowrap transition-all ${
                activeTab === num 
                  ? "bg-brand-600 text-white shadow-md" 
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Konsept {num}: {num === 1 ? "Premium Yaşam Tarzı (Görsel)" : num === 2 ? "Güven & Sosyal Kanıt" : "3 Adımda Yolculuk"}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-0">
          {activeTab === 1 && <BentoConcept1 />}
          {activeTab === 2 && <BentoConcept2 />}
          {activeTab === 3 && <BentoConcept3 />}
        </div>
      </div>
    </div>
  );
}
