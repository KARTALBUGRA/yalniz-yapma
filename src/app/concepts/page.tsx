"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ShieldCheck, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// KONSEPT 1: İÇ SES SOHBET SİMÜLASYONU
function Concept1() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev < 4 ? prev + 1 : prev));
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 relative flex flex-col">
      <div className="bg-white px-6 py-4 border-b flex items-center justify-center shadow-sm z-10">
        <span className="font-display font-bold text-ink">İç Sesin</span>
      </div>
      <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
        <AnimatePresence>
          {step >= 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
              <div className="bg-slate-200 text-ink px-4 py-3 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm">
                Yine mi hafta sonu evdeyiz... Herkesin bir işi var.
              </div>
            </motion.div>
          )}
          {step >= 1 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
              <div className="bg-slate-200 text-ink px-4 py-3 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm">
                Date app'lerdeki insanlara da hiç güvenemiyorum artık. Ya fake çıkarsa?
              </div>
            </motion.div>
          )}
          {step >= 2 && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-start mt-4">
              <div className="bg-brand-600 text-white px-5 py-4 rounded-2xl rounded-tl-none max-w-[90%] shadow-lg shadow-brand-500/30">
                <p className="font-bold mb-2">Neden riske atasın ki?</p>
                <p className="text-sm opacity-90">Bizimle %100 onaylı ve güvenilir profesyonellerle vakit geçirebilir veya hazır olan gruplarımıza anında dahil olabilirsin!</p>
              </div>
            </motion.div>
          )}
          {step >= 3 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3 mt-6">
              <button className="bg-white border-2 border-brand-500 text-brand-700 font-bold py-3 rounded-xl shadow-sm hover:bg-brand-50">
                Toplu Etkinliklere Katıl
              </button>
              <button className="bg-brand-600 text-white font-bold py-3 rounded-xl shadow-md hover:bg-brand-700">
                Özel Eşlikçi Çağır
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {step < 4 && (
        <button onClick={() => setStep(4)} className="absolute bottom-4 right-4 text-xs bg-white/80 px-3 py-1 rounded-full text-slate-500">Hızlandır</button>
      )}
    </div>
  );
}

// KONSEPT 2: İNTERAKTİF YOL AYRIMI
function Concept2() {
  const [selected, setSelected] = useState<"none" | "group" | "private">("none");

  return (
    <div className="w-full max-w-3xl mx-auto h-[600px] bg-ink rounded-3xl overflow-hidden shadow-2xl relative flex flex-col justify-center items-center p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.15),transparent_70%)] pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {selected === "none" ? (
          <motion.div key="question" exit={{ opacity: 0, y: -20 }} className="text-center w-full z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-12">Şu anki en büyük problemin ne?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <button 
                onClick={() => setSelected("group")}
                className="bg-white/10 hover:bg-white/20 border border-white/20 transition-all p-8 rounded-3xl text-left group"
              >
                <Users className="w-10 h-10 text-brand-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">Sosyal çevrem yok</h3>
                <p className="text-slate-400 text-sm">Arkadaşlarımla planlar uyuşmuyor, tek başıma da etkinliklere gitmek istemiyorum.</p>
              </button>
              
              <button 
                onClick={() => setSelected("private")}
                className="bg-white/10 hover:bg-white/20 border border-white/20 transition-all p-8 rounded-3xl text-left group"
              >
                <ShieldCheck className="w-10 h-10 text-amber-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">Güven problemi</h3>
                <p className="text-slate-400 text-sm">Date app'lerdeki sahte profillerden yoruldum. Kaliteli ve risksiz vakit geçirmek istiyorum.</p>
              </button>
            </div>
          </motion.div>
        ) : selected === "group" ? (
          <motion.div key="answer-group" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-lg z-10 bg-white p-10 rounded-3xl">
            <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users size={40} />
            </div>
            <h2 className="text-3xl font-display font-bold text-ink mb-4">Masadaki 4. Kişi Hazır!</h2>
            <p className="text-ink-muted mb-8 text-lg">Kimseyi beklemek zorunda değilsin. Onaylı üyelerimizle anında okey masasına, yürüyüşe veya konsere dahil ol.</p>
            <button className="w-full bg-brand-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:scale-105 transition-transform">
              Etkinliklere Göz At
            </button>
            <button onClick={() => setSelected("none")} className="mt-4 text-sm text-slate-500 hover:text-ink">Geri Dön</button>
          </motion.div>
        ) : (
          <motion.div key="answer-private" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-lg z-10 bg-gradient-to-br from-amber-50 to-orange-50 p-10 rounded-3xl border border-amber-200">
            <div className="w-20 h-20 bg-amber-200 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-3xl font-display font-bold text-amber-900 mb-4">Sıfır Risk. %100 Kalite.</h2>
            <p className="text-amber-800/80 mb-8 text-lg">Tüm eşlikçilerimiz kimlik onaylı ve profesyoneldir. Sürpriz yok, sadece harika bir deneyim var.</p>
            <button className="w-full bg-amber-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-amber-600/30 hover:scale-105 transition-transform">
              Premium Eşlikçi Seç
            </button>
            <button onClick={() => setSelected("none")} className="mt-4 text-sm text-amber-700 hover:text-amber-900">Geri Dön</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// KONSEPT 3: GÖRSEL KARŞILAŞTIRMA (APPLE STİLİ)
function Concept3() {
  const [hovered, setHovered] = useState(false);

  return (
    <div 
      className="w-full max-w-4xl mx-auto h-[600px] rounded-3xl overflow-hidden shadow-2xl relative cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered(!hovered)}
    >
      {/* DURUM 1: PROBLEM (Karanlık/Flu) */}
      <div className={`absolute inset-0 bg-slate-900 transition-opacity duration-1000 flex flex-col items-center justify-center p-8 ${hovered ? 'opacity-0' : 'opacity-100'}`}>
        <div className="max-w-xl text-center">
          <ShieldCheck className="w-16 h-16 text-slate-700 mx-auto mb-6 opacity-50" />
          <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-600 mb-6">Sahte profiller.<br/>Bozulan planlar.</h2>
          <p className="text-xl text-slate-500">Sosyalleşmek bu kadar zor ve güvensiz olmamalıydı.</p>
          <div className="mt-12 animate-bounce">
            <span className="text-slate-500 text-sm uppercase tracking-widest">Çözümü Görmek İçin Tıkla / Üzerine Gel</span>
          </div>
        </div>
      </div>

      {/* DURUM 2: ÇÖZÜM (Aydınlık/Lüks) */}
      <div className={`absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-500 to-sky-400 transition-opacity duration-1000 flex flex-col items-center justify-center p-8 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-2xl text-center z-10">
          <div className="flex justify-center gap-4 mb-8">
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-md">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 drop-shadow-md">Garantili Deneyim.<br/>Gerçek İnsanlar.</h2>
          <p className="text-xl text-sky-50 mb-10 font-medium">İster onaylı gruplara katıl, ister profesyonel premium eşlikçiyle %100 güvenli bir gün geçir.</p>
          
          <div className="flex gap-4 justify-center">
            <button className="bg-white text-brand-600 font-bold px-8 py-4 rounded-full shadow-xl hover:scale-105 transition-transform">
              Hemen Başla
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConceptsPreview() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-ink">"Neden İhtiyacım Var?" Konsept Testi</h1>
            <p className="text-ink-muted mt-2">Menüdeki "Nasıl Çalışır?" butonuna basıldığında açılacak ikna edici ekran için 3 farklı tasarım konsepti.</p>
          </div>
          <Link href="/" className="px-6 py-2 bg-slate-200 text-slate-700 font-bold rounded-full hover:bg-slate-300 transition">
            Ana Sayfaya Dön
          </Link>
        </div>

        <div className="flex bg-white p-2 rounded-2xl shadow-sm mb-8 overflow-x-auto">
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
              Konsept {num}: {num === 1 ? "İç Ses (Chat)" : num === 2 ? "Yol Ayrımı" : "Görsel Kontrast"}
            </button>
          ))}
        </div>

        <div className="bg-white/50 backdrop-blur-sm p-4 sm:p-8 rounded-3xl border border-white shadow-sm">
          {activeTab === 1 && <Concept1 />}
          {activeTab === 2 && <Concept2 />}
          {activeTab === 3 && <Concept3 />}
        </div>
        
        <div className="mt-8 text-center text-slate-500 text-sm">
          <p>Herhangi birini seçebilir veya özelliklerini harmanlayabiliriz (Örn: Konsept 2'nin tasarımı, Konsept 1'in metinleri gibi).</p>
        </div>
      </div>
    </div>
  );
}
