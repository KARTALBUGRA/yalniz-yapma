"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle, ArrowRight, ShieldCheck, Clock, Calendar, MapPin, Briefcase, GlassWater, Plane, Coffee, Info, AlertTriangle } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

const CONCEPTS = [
  { id: 'business', label: 'İş Yemeği / Kurumsal', icon: Briefcase, color: 'from-blue-900 to-slate-800' },
  { id: 'party', label: 'Gece Hayatı / Parti', icon: GlassWater, color: 'from-fuchsia-900 to-purple-900' },
  { id: 'travel', label: 'Seyahat / Tatil', icon: Plane, color: 'from-emerald-900 to-teal-900' },
  { id: 'casual', label: 'Günlük Aktivite', icon: Coffee, color: 'from-amber-700 to-orange-900' },
  { id: 'other', label: 'Diğer', icon: Info, color: 'from-slate-700 to-slate-900' },
];

const HOURS = [2, 4, 8, 24];

export function CompanionRequest() {
  const { user, isAuthenticated, openAuthModal, openPointsModal, requestCompanion } = useAuthStore();
  const [step, setStep] = useState(1);
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [selectedHours, setSelectedHours] = useState<number>(4);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [timeDetails, setTimeDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const selectedConceptData = CONCEPTS.find(c => c.id === selectedConcept);

  const getNextDays = () => {
    const days = [];
    const today = new Date();
    const dayNames = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
    const monthNames = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
    for (let i = 0; i < 4; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);
      let label = "";
      if (i === 0) label = "Bugün";
      else if (i === 1) label = "Yarın";
      else label = `${dayNames[nextDate.getDay()]}`;
      
      days.push({
        value: `${nextDate.getDate()} ${monthNames[nextDate.getMonth()]}`,
        label: label,
      });
    }
    return days;
  };

  const DAYS = getNextDays();
  const TIMES = ["12:00", "15:00", "18:00", "20:00", "22:00", "00:00"];


  const handleNext = () => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    if (step === 1 && !selectedConcept) {
      setError("Lütfen bir konsept seçin.");
      return;
    }
    if (step === 2 && (!selectedDay || !selectedTime)) {
      setError("Lütfen tarih ve saat seçin.");
      return;
    }
    setError("");
    setStep(s => s + 1);
  };

  const handleBack = () => {
    setError("");
    setStep(s => s - 1);
  };

  const handleSubmit = () => {
    if (!isAuthenticated || !user) return;

    const success = requestCompanion({
      concept: selectedConceptData?.label || "",
      hours: selectedHours,
      date: `${selectedDay} - ${selectedTime}`,
      details: details.trim() !== "" ? details.trim() : undefined,
      timeDetails: timeDetails.trim() !== "" ? timeDetails.trim() : undefined
    });

    if (success) {
      setSubmitted(true);
    } else {
      setError("Bir hata oluştu. Lütfen tekrar deneyin.");
    }
  };

  return (
    <section id="apply" className="scroll-mt-24 py-20 bg-ink relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 relative z-10">
        
        <div className="text-center mb-12">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-300 text-sm font-medium mb-6">
             <ShieldCheck size={16} /> TCKN Onaylı Güvenli Eşlikçiler
           </div>
           <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Premium Eşlikçi Çağır</h2>
           <p className="text-lg text-white/60 max-w-2xl mx-auto">Sadece onaylı üyelerimize özel, ihtiyaçlarınıza anında uyum sağlayan lüks eşlikçi rezervasyon sistemi.</p>
        </div>

        <div className="w-full bg-[#111b21] rounded-[2rem] shadow-2xl border border-white/10 overflow-hidden backdrop-blur-md">
          
          {submitted ? (
             <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-16 text-center">
               <div className="w-24 h-24 bg-brand-500/20 text-brand-400 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-brand-500/50">
                 <CheckCircle size={48} />
               </div>
               <h3 className="text-3xl font-display font-bold text-white mb-4">Talebiniz Alındı</h3>
               <p className="text-lg text-white/60 mb-8 max-w-lg mx-auto">
                 Talebiniz uzman müşteri temsilcilerimize iletildi. Kriterlerinize uygun premium eşlikçilerimiz ve size özel fiyat teklifimizle en kısa sürede iletişime geçeceğiz. Siparişinizi <Link href="/profilim" className="text-brand-400 font-bold hover:underline">Profilim</Link> sekmesinden takip edebilirsiniz.
               </p>
             </motion.div>
          ) : (
            <div className="flex flex-col md:flex-row min-h-[500px]">
              
              {/* Left Side: Dynamic Cost & Info */}
              <div className="md:w-1/3 bg-black/40 p-8 border-r border-white/5 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Talep Özeti</h3>
                  <p className="text-white/50 text-sm mb-6">Seçimlerinize göre müşteri temsilcimiz size özel fiyat çıkaracaktır.</p>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/60">Konsept</span>
                      <span className="text-white font-medium text-right">{selectedConceptData ? selectedConceptData.label : '-'}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/60">Süre</span>
                      <span className="text-white font-medium text-right">{selectedHours} Saat</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/60">Fiyatlandırma</span>
                      <span className="text-brand-400 font-medium text-right">Teklif Bekleniyor</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  {!isAuthenticated && (
                    <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/20 flex gap-3 text-amber-200/80 text-xs">
                      <Info size={20} className="shrink-0 text-amber-500" />
                      Rezervasyonu tamamlamak için güvenli giriş yapmalısınız.
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Flow */}
              <div className="md:w-2/3 p-8 flex flex-col">
                <AnimatePresence mode="wait">
                  
                  {step === 1 && (
                    <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">Konsept Seçimi</h3>
                      <p className="text-white/50 text-sm mb-6">Nasıl bir eşlikçiye ihtiyacınız var?</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {CONCEPTS.map(c => (
                          <button
                            key={c.id}
                            onClick={() => { setSelectedConcept(c.id); setError(""); }}
                            className={`relative overflow-hidden p-6 rounded-2xl border text-left transition-all ${selectedConcept === c.id ? 'border-brand-500 shadow-[0_0_30px_rgba(59,130,246,0.3)]' : 'border-white/10 hover:bg-white/5'} ${c.id === 'other' ? 'sm:col-span-2' : ''}`}
                          >
                            <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${c.color}`} />
                            <div className="relative z-10">
                              <c.icon className={`mb-4 ${selectedConcept === c.id ? 'text-brand-400' : 'text-white/50'}`} size={28} />
                              <h4 className="text-lg font-bold text-white">{c.label}</h4>
                            </div>
                          </button>
                        ))}
                      </div>

                      {selectedConcept && (
                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                          <label className="block text-sm font-medium text-white/70 mb-3">
                            {selectedConcept === 'other' ? "Aktivitenizi kısaca açıklayabilirsiniz (Zorunlu değil)" : "Dilerseniz aktivite hakkında detay ekleyin (Zorunlu değil)"}
                          </label>
                          <textarea 
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder="Örn: Akşam 8'de İstinye Park'ta buluşulacak..."
                            className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:border-brand-500 transition outline-none resize-none h-24 color-scheme-dark"
                          />
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 space-y-8">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Zaman ve Süre</h3>
                        <p className="text-white/50 text-sm mb-6">Eşlikçi size ne kadar süre eşlik edecek?</p>

                        <label className="block text-sm font-medium text-white/70 mb-3">Süre Seçimi</label>
                        <div className="grid grid-cols-4 gap-2 mb-6">
                          {HOURS.map(h => (
                            <button
                              key={h}
                              onClick={() => setSelectedHours(h)}
                              className={`py-3 rounded-xl border font-bold transition-all ${selectedHours === h ? 'bg-brand-500 border-brand-400 text-ink' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'}`}
                            >
                              {h} Saat
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                          <div>
                            <label className="block text-sm font-medium text-white/70 mb-3">Tarih</label>
                            <div className="relative">
                               <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                               <input 
                                 type="date" 
                                 value={selectedDay || ""}
                                 onChange={(e) => { setSelectedDay(e.target.value); setError(""); }}
                                 className="w-full relative bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:border-brand-500 transition outline-none color-scheme-dark [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:z-10" 
                               />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-white/70 mb-3">Saat</label>
                            <div className="relative">
                               <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                               <input 
                                 type="time" 
                                 value={selectedTime || ""}
                                 onChange={(e) => { setSelectedTime(e.target.value); setError(""); }}
                                 className="w-full relative bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:border-brand-500 transition outline-none color-scheme-dark [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:z-10" 
                               />
                            </div>
                          </div>
                        </div>
                      </div>                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 border-t border-white/10 pt-6">
                        <label className="block text-sm font-medium text-white/70 mb-3">
                          Zamanlamayla ilgili eklemek istediğiniz bir şey var mı? (Örn: 4 Günlük İstiyorum vs. - Zorunlu Değil)
                        </label>
                        <textarea 
                          value={timeDetails}
                          onChange={(e) => setTimeDetails(e.target.value)}
                          placeholder="Zaman ve süre ile ilgili özel notunuzu buraya yazabilirsiniz..."
                          className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:border-brand-500 transition outline-none resize-none h-20 color-scheme-dark"
                        />
                      </motion.div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-6">Siparişi Onayla</h3>
                      
                      <div className="bg-brand-500/10 border border-brand-500/30 rounded-2xl p-6 mb-6">
                        <div className="flex items-start gap-4">
                          <div className="bg-brand-500/20 p-2 rounded-full">
                             <ShieldCheck size={24} className="text-brand-400" />
                          </div>
                          <div>
                            <h4 className="text-white font-bold mb-1">Gizlilik ve Fiyatlandırma</h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                              Talebiniz gizlilik içinde incelenecek ve belirttiğiniz detaylara göre size özel, en uygun premium fiyatlandırma teklifiyle dönüş yapılacaktır.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>

                {/* Footer Controls */}
                <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                  <div>
                    {error && (
                      <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 px-3 py-1.5 rounded-lg border border-red-400/20">
                        <AlertTriangle size={16} /> {error}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-3">
                    {step > 1 && (
                      <button onClick={handleBack} className="px-6 py-3 rounded-full font-medium text-white/70 hover:bg-white/10 transition">
                        Geri
                      </button>
                    )}
                    
                    {step < 3 ? (
                      <button onClick={handleNext} className="flex items-center gap-2 px-8 py-3 rounded-full font-medium bg-brand-500 text-ink hover:bg-brand-400 transition shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                        Devam Et <ArrowRight size={18} />
                      </button>
                    ) : (
                      <button onClick={handleSubmit} className="flex items-center gap-2 px-8 py-3 rounded-full font-medium bg-brand-500 text-ink hover:bg-brand-400 transition shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                        Fiyat Teklifi Al <CheckCircle size={18} />
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
