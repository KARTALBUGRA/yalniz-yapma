"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Calendar, Users, User, ArrowRight, Ticket } from "lucide-react";

export function HeroAnimation({ isActive = true }: { isActive?: boolean }) {
  const [tab, setTab] = useState<"group" | "private">("group");
  const [step, setStep] = useState(0);

  // Otomatik döngü
  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % (tab === "group" ? 3 : 4));
    }, 3500);
    return () => clearInterval(timer);
  }, [tab, isActive]);

  return (
    <div className="w-full h-full flex flex-col pt-4">
      {/* Sekmeler (Tabs) */}
      <div className="flex justify-center gap-2 px-6 relative z-30 mb-4">
        <button
          onClick={() => { setTab("group"); setStep(0); }}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
            tab === "group" ? "bg-brand-600 text-white shadow-md scale-105" : "bg-white/50 text-ink-muted hover:bg-white/80"
          }`}
        >
          Toplu Etkinlik
        </button>
        <button
          onClick={() => { setTab("private"); setStep(0); }}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
            tab === "private" ? "bg-ink text-white shadow-md scale-105" : "bg-white/50 text-ink-muted hover:bg-white/80"
          }`}
        >
          Özel Eşlikçi
        </button>
      </div>

      {/* Animasyon Alanı */}
      <div className="relative flex-1 px-4 sm:px-6 pb-20">
        <AnimatePresence mode="wait">
          
          {/* ================= TOPLU ETKİNLİK ANİMASYONU ================= */}
          {tab === "group" && (
            <motion.div key={`group-${step}`} className="absolute inset-x-4 sm:inset-x-6 top-0" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              
              {/* Adım 0: Etkinlik Seçimi (Liste ve Tıklama) */}
              {step === 0 && (
                <div className="space-y-4">
                  {/* Etkinlik 1 (Aktif ve Tıklanacak) */}
                  <motion.div animate={{ scale: [1, 1.02, 1], borderColor: ["#f1f5f9", "#0ea5e9", "#f1f5f9"] }} transition={{ delay: 2, duration: 0.5 }} className="bg-white rounded-2xl p-4 shadow-md border border-brand-200 ring-2 ring-brand-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-brand-50/0 animate-[pulse_0.5s_ease-in-out_2s]" />
                    <div className="flex justify-between items-start mb-3 relative z-10">
                      <span className="bg-brand-50 text-brand-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Oyun & Eğlence</span>
                      <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Son 1 Yer</span>
                    </div>
                    <h3 className="text-sm font-bold text-ink mb-2 relative z-10">Okey 4'lüsü Aranıyor</h3>
                    <div className="flex -space-x-2 mb-3 relative z-10">
                      {["👨", "👩", "👨"].map((a, i) => (
                        <span key={i} className="w-6 h-6 flex items-center justify-center bg-slate-100 rounded-full text-xs border border-white z-10 relative shadow-sm">{a}</span>
                      ))}
                      <span className="w-6 h-6 flex items-center justify-center bg-brand-100 text-brand-600 rounded-full text-[10px] font-bold border border-white border-dashed z-0 relative shadow-sm">+1</span>
                    </div>
                    <motion.div animate={{ backgroundColor: ["#0284c7", "#0369a1", "#0284c7"] }} transition={{ delay: 2.2, duration: 0.3 }} className="w-full bg-brand-600 text-white text-xs font-bold py-2 rounded-xl text-center relative z-10">
                      Hemen Katıl
                    </motion.div>
                  </motion.div>

                  {/* Etkinlik 2 */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <span className="bg-brand-50 text-brand-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Kültür & Sosyal</span>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">5/8 Dolu</span>
                    </div>
                    <h3 className="text-sm font-bold text-ink mb-2">Kaleiçi Yürüyüş</h3>
                    <div className="flex -space-x-2 mb-3">
                      {["👩", "👨", "👩", "👨", "👩"].map((a, i) => (
                        <span key={i} className="w-6 h-6 flex items-center justify-center bg-slate-100 rounded-full text-xs border border-white z-10 relative shadow-sm">{a}</span>
                      ))}
                      <span className="w-6 h-6 flex items-center justify-center bg-slate-50 text-slate-400 rounded-full text-[10px] font-bold border border-white border-dashed z-0 relative shadow-sm">+3</span>
                    </div>
                    <div className="w-full bg-brand-600 text-white text-xs font-bold py-2 rounded-xl text-center">
                      Hemen Katıl
                    </div>
                  </div>

                  {/* Etkinlik 3 */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <span className="bg-brand-50 text-brand-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Sanat</span>
                      <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">Dolu</span>
                    </div>
                    <h3 className="text-sm font-bold text-ink mb-2">Açık Hava Sineması</h3>
                    <div className="flex -space-x-2 mb-3">
                      {["👨", "👨", "👩", "👩"].map((a, i) => (
                        <span key={i} className="w-6 h-6 flex items-center justify-center bg-slate-100 rounded-full text-xs border border-white z-10 relative shadow-sm">{a}</span>
                      ))}
                    </div>
                    <div className="w-full bg-red-50 text-red-600 text-xs font-bold py-2 rounded-xl text-center border border-red-100 shadow-sm">
                      Kontenjan Doldu
                    </div>
                  </div>
                </div>
              )}

              {/* Adım 1: Abonelik Onayı (İlk Etkinlik Ücretsiz) */}
              {step === 1 && (
                <div className="bg-white rounded-2xl p-5 shadow-xl border border-brand-200 text-center relative overflow-hidden mt-8">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-brand-100 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  
                  {/* Ücretsiz Etiket */}
                  <motion.div initial={{ rotate: -15, scale: 0 }} animate={{ rotate: -15, scale: 1 }} transition={{ type: "spring", delay: 0.3 }} className="absolute -left-2 top-4 bg-amber-400 text-ink text-[9px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1 z-20 border border-amber-300">
                    <Ticket size={10} /> 1. Etkinlik Bedava!
                  </motion.div>

                  <Users className="text-brand-500 mx-auto mb-2 relative z-10 mt-4" size={24} />
                  <h3 className="text-sm font-bold text-ink mb-1 relative z-10">Sosyal Kulübe Katıl</h3>
                  <p className="text-[10px] text-ink-muted mb-4 relative z-10">Haftalık toplu etkinliklere katılmak için abone olun. <strong className="text-brand-600">İlk deneme tamamen ücretsiz!</strong></p>
                  
                  <motion.div 
                    initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.5, ease: "linear", delay: 1 }}
                    className="h-8 bg-brand-600 text-white text-xs font-bold rounded-xl flex items-center justify-center overflow-hidden whitespace-nowrap relative z-10"
                  >
                    Aboneliği Başlat
                  </motion.div>
                </div>
              )}

              {/* Adım 2: Başarı */}
              {step === 2 && (
                <div className="bg-white rounded-2xl p-5 shadow-md border border-green-200 text-center mt-12">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={24} />
                  </motion.div>
                  <h3 className="text-sm font-bold text-ink mb-1">Kulübe Hoş Geldiniz!</h3>
                  <p className="text-[10px] text-ink-muted mb-3">Okey etkinliği için 4. kişi siz oldunuz. Ücretsiz biletiniz tanımlandı.</p>
                  <div className="flex justify-center -space-x-2 mt-2">
                    {["👨", "👩", "👨"].map((a, i) => (
                      <span key={i} className="w-6 h-6 flex items-center justify-center bg-slate-100 rounded-full text-xs border border-white z-10 relative shadow-sm">{a}</span>
                    ))}
                    <motion.span initial={{ scale: 0, x: -10 }} animate={{ scale: 1, x: 0 }} transition={{ type: "spring", delay: 0.5 }} className="w-6 h-6 flex items-center justify-center bg-green-100 rounded-full text-xs border-2 border-green-500 z-20 relative shadow-sm">👱‍♂️</motion.span>
                  </div>
                </div>
              )}

            </motion.div>
          )}

          {/* ================= ÖZEL EŞLİKÇİ ANİMASYONU ================= */}
          {tab === "private" && (
            <motion.div key={`private-${step}`} className="absolute inset-x-4 sm:inset-x-6 top-0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              
              {/* Adım 0: Form (Kimlik - İsim ve E-posta) */}
              {step === 0 && (
                <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
                  <div className="bg-sand-50 p-2 border-b border-slate-100 flex items-center gap-2">
                    <div className="w-5 h-5 bg-ink text-white rounded-full flex items-center justify-center text-[10px]"><User size={10}/></div>
                    <div className="h-1 flex-1 bg-slate-200 rounded-full"><div className="h-full w-1/4 bg-ink rounded-full" /></div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xs font-bold text-ink mb-3">Bize kendinizden bahsedin</h3>
                    <div className="space-y-2 mb-4">
                      {/* İsim Alanı */}
                      <div className="h-7 bg-sand-50 rounded border border-brand-200 flex items-center px-2">
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[10px] text-ink font-medium">Ahmet Yılmaz</motion.span>
                      </div>
                      {/* E-posta Alanı */}
                      <div className="h-7 bg-sand-50 rounded border border-brand-200 flex items-center px-2">
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="text-[10px] text-ink font-medium">ahmet@ornek.com</motion.span>
                      </div>
                    </div>
                    <motion.div initial={{ scale: 1 }} animate={{ scale: [1, 0.95, 1], backgroundColor: ["#0f172a", "#1e293b", "#0f172a"] }} transition={{ duration: 0.5, delay: 2.5 }} className="w-full bg-ink text-white text-[10px] font-bold py-2 rounded-lg text-center flex items-center justify-center gap-1">Devam Et <ArrowRight size={10}/></motion.div>
                  </div>
                </div>
              )}

              {/* Adım 1: Form (Plan) */}
              {step === 1 && (
                <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
                  <div className="bg-sand-50 p-2 border-b border-slate-100 flex items-center gap-2">
                    <div className="w-5 h-5 bg-ink text-white rounded-full flex items-center justify-center text-[10px]"><Calendar size={10}/></div>
                    <div className="h-1 flex-1 bg-slate-200 rounded-full"><div className="h-full w-2/4 bg-ink rounded-full" /></div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xs font-bold text-ink mb-3">Planınız nedir?</h3>
                    <div className="space-y-2 mb-4">
                      <div className="h-7 bg-sand-50 rounded border border-brand-300 ring-1 ring-brand-100 flex items-center px-2">
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[10px] text-ink font-medium">Akşam yemeği ve sohbet</motion.span>
                      </div>
                      <div className="h-7 bg-sand-50 rounded border border-brand-300 flex items-center px-2 text-[10px] text-ink font-medium gap-1">
                        <Calendar size={10} className="text-brand-500"/> <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>24 Mayıs, 20:00</motion.span>
                      </div>
                    </div>
                    <motion.div initial={{ scale: 1 }} animate={{ scale: [1, 0.95, 1], backgroundColor: ["#0f172a", "#1e293b", "#0f172a"] }} transition={{ duration: 0.5, delay: 2.5 }} className="w-full bg-ink text-white text-[10px] font-bold py-2 rounded-lg text-center flex items-center justify-center gap-1">Devam Et <ArrowRight size={10}/></motion.div>
                  </div>
                </div>
              )}

              {/* Adım 2: Form (Tercih - Cinsiyet) */}
              {step === 2 && (
                <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
                  <div className="bg-sand-50 p-2 border-b border-slate-100 flex items-center gap-2">
                    <div className="w-5 h-5 bg-ink text-white rounded-full flex items-center justify-center text-[10px]"><CheckCircle size={10}/></div>
                    <div className="h-1 flex-1 bg-slate-200 rounded-full"><div className="h-full w-3/4 bg-ink rounded-full" /></div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xs font-bold text-ink mb-1">Son bir detay</h3>
                    <p className="text-[9px] text-ink-muted mb-3 leading-tight">Size eşlik edecek premium partner için cinsiyet tercihiniz var mı?</p>
                    
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {/* Kadın */}
                      <motion.div animate={{ scale: [1, 1.05, 1], backgroundColor: ["#ffffff", "#f0f9ff", "#f0f9ff"], borderColor: ["#e2e8f0", "#0ea5e9", "#0ea5e9"], color: ["#475569", "#0369a1", "#0369a1"] }} transition={{ delay: 1, duration: 0.3 }} className="border border-slate-200 rounded-lg text-[9px] font-bold text-center py-2 text-slate-600">
                        Kadın
                      </motion.div>
                      {/* Erkek */}
                      <div className="border border-slate-200 rounded-lg text-[9px] font-bold text-center py-2 text-slate-600">Erkek</div>
                      {/* Fark Etmez */}
                      <div className="border border-slate-200 rounded-lg text-[9px] font-bold text-center py-2 text-slate-600">Fark Etmez</div>
                    </div>

                    <motion.div initial={{ scale: 1 }} animate={{ scale: [1, 0.95, 1], backgroundColor: ["#0284c7", "#0369a1", "#0284c7"] }} transition={{ duration: 0.5, delay: 2.5 }} className="w-full bg-brand-600 text-white text-[10px] font-bold py-2 rounded-lg text-center flex items-center justify-center gap-1 shadow-sm">
                      Talebi Gönder <CheckCircle size={10}/>
                    </motion.div>
                  </div>
                </div>
              )}

              {/* Adım 3: Başarı */}
              {step === 3 && (
                <div className="bg-white rounded-2xl p-6 shadow-md border border-brand-200 text-center relative overflow-hidden mt-8">
                  <div className="absolute inset-0 bg-brand-50/50" />
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="w-12 h-12 bg-white text-brand-600 rounded-full flex items-center justify-center mx-auto mb-3 relative z-10 shadow-sm border border-brand-100">
                    <CheckCircle size={24} />
                  </motion.div>
                  <h3 className="text-sm font-bold text-ink mb-2 relative z-10">Talebiniz Alındı</h3>
                  <p className="text-[10px] text-ink-muted relative z-10">Premium partneriniz için operasyon ekibimiz en kısa sürede sizinle iletişime geçecektir.</p>
                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
