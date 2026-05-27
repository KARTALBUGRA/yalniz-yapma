"use client";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";
import { User, Activity, CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";

export function WaitlistCta() {
  const { t } = useI18n();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const nextStep = () => setStep(s => Math.min(3, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleSubmit = () => {
    setSubmitted(true);
  }

  return (
    <section id="apply" className="scroll-mt-24 py-16 sm:py-24 bg-brand-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        <div className="text-center mb-12">
           <h2 className="text-4xl font-display font-bold text-ink mb-4">{t.cta.title}</h2>
           <p className="text-lg text-ink-muted max-w-2xl mx-auto">{t.cta.subtitle}</p>
        </div>

        <div className="w-full bg-white rounded-3xl shadow-soft border border-brand-200 overflow-hidden">
          
          {submitted ? (
             <div className="p-16 text-center">
               <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <CheckCircle size={48} />
               </div>
               <h3 className="text-3xl font-display font-bold text-ink mb-4">Talebiniz Alındı!</h3>
               <p className="text-lg text-ink-muted mb-8">Premium eşlikçi talebiniz değerlendirmeye alınmıştır. En kısa sürede iletişime geçeceğiz.</p>
             </div>
          ) : (
            <>
              {/* Header / Progress */}
              <div className="bg-sand-50 p-6 border-b border-slate-200 flex justify-between items-center relative">
                <div className="absolute bottom-0 left-0 h-1 bg-brand-500 transition-all duration-300" style={{ width: `${(step/3)*100}%` }} />
                
                {[ { id: 1, label: "Kimlik", icon: User }, { id: 2, label: "Özel Etkinlik", icon: Activity }, { id: 3, label: "Tercih", icon: CheckCircle } ].map(s => (
                  <div key={s.id} className={`flex items-center gap-2 ${step >= s.id ? "text-brand-600" : "text-slate-400"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= s.id ? "bg-brand-100" : "bg-slate-100"}`}>
                      <s.icon size={16} />
                    </div>
                    <span className="font-semibold text-sm hidden sm:block">{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="p-8 md:p-12 min-h-[350px]">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <h3 className="text-2xl font-bold text-ink">Bize kendinizden bahsedin</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-ink mb-1">Adınız Soyadınız</label>
                          <input type="text" className="w-full bg-sand-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:border-brand-500 transition outline-none" placeholder="Örn: Ahmet Yılmaz" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-ink mb-1">E-posta Adresiniz</label>
                          <input type="email" className="w-full bg-sand-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:border-brand-500 transition outline-none" placeholder="ornek@mail.com" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <h3 className="text-2xl font-bold text-ink">Planınız nedir?</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-ink mb-1">Hangi Aktivite?</label>
                          <input type="text" className="w-full bg-sand-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:border-brand-500 transition outline-none" placeholder="Örn: Benim teknemde akşam yemeği..." />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-ink mb-1">Tarih ve Saat</label>
                          <input type="datetime-local" className="w-full bg-sand-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:border-brand-500 transition outline-none" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <h3 className="text-2xl font-bold text-ink">Son bir detay</h3>
                      <p className="text-slate-500">Size özel eşlik edecek onaylı premium partnerimiz için bir cinsiyet tercihiniz var mı?</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {["Kadın", "Erkek", "Fark Etmez"].map(gender => (
                          <label key={gender} className="cursor-pointer">
                            <input type="radio" name="gender" className="peer sr-only" />
                            <div className="text-center py-4 border-2 border-slate-200 rounded-xl peer-checked:border-brand-500 peer-checked:bg-brand-50 peer-checked:text-brand-700 hover:border-brand-300 transition font-medium">
                              {gender}
                            </div>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="bg-slate-50 p-6 border-t border-slate-200 flex justify-between">
                <button onClick={prevStep} disabled={step === 1} className="flex items-center gap-2 px-6 py-2.5 rounded-full font-medium text-slate-600 hover:bg-slate-200 disabled:opacity-0 transition">
                  <ArrowLeft size={18} /> Geri
                </button>
                {step < 3 ? (
                  <button onClick={nextStep} className="flex items-center gap-2 px-6 py-2.5 rounded-full font-medium bg-ink text-white hover:bg-slate-800 transition">
                    Devam Et <ArrowRight size={18} />
                  </button>
                ) : (
                  <button onClick={handleSubmit} className="flex items-center gap-2 px-8 py-2.5 rounded-full font-medium bg-brand-600 text-white hover:bg-brand-700 transition shadow-sm">
                    Talebi Gönder <CheckCircle size={18} />
                  </button>
                )}
              </div>
            </>
          )}

        </div>
      </div>
    </section>
  )
}
