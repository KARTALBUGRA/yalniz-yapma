import { motion, AnimatePresence } from "framer-motion";
import { X, Users, ArrowRight, ShieldCheck, CheckCheck } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

export function HowItWorksModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setStep(0);
      const timeouts: NodeJS.Timeout[] = [];
      timeouts.push(setTimeout(() => setStep(1), 1000));
      timeouts.push(setTimeout(() => setStep(2), 2500));
      timeouts.push(setTimeout(() => setStep(3), 4000));
      timeouts.push(setTimeout(() => setStep(4), 5500));
      timeouts.push(setTimeout(() => setStep(5), 7500));
      
      return () => {
        timeouts.forEach(clearTimeout);
        document.body.style.overflow = "auto";
      };
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
        >
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-md" onClick={onClose} />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-md h-[600px] max-h-[85vh] bg-[#efeae2] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20 flex flex-col"
          >
            {/* WhatsApp Header */}
            <div className="bg-[#008069] text-white px-4 py-3 flex items-center gap-3 z-10 shadow-sm shrink-0">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                <Users size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold truncate leading-tight">Hafta Sonu Planları 🍻</h3>
                <p className="text-xs text-white/80 truncate">Siz, Ahmet, Ceren, Can</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto relative bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-black/5">
              
              <AnimatePresence>
                {step >= 1 && (
                  <motion.div key="msg-1" initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="flex justify-end mb-2">
                    <div className="bg-[#d9fdd3] text-[#111b21] px-3 py-2 rounded-2xl rounded-tr-none max-w-[85%] shadow-sm relative text-[15px]">
                      Akşama n'apıyoruzzzz? 🥳
                      <span className="text-[10px] text-slate-400 ml-2 float-right mt-1.5"><CheckCheck size={14} className="inline text-blue-500" /></span>
                    </div>
                  </motion.div>
                )}

                {step >= 2 && (
                  <motion.div key="msg-2" initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="flex justify-start">
                    <div className="bg-white text-[#111b21] px-3 py-2 rounded-2xl rounded-tl-none max-w-[85%] shadow-sm text-[15px]">
                      <span className="text-[#e542a3] text-xs font-bold block mb-0.5">Ahmet</span>
                      Kanka benim hiç param yok bu ay pas 💸
                    </div>
                  </motion.div>
                )}

                {step >= 3 && (
                  <motion.div key="msg-3" initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="flex justify-start">
                    <div className="bg-white text-[#111b21] px-3 py-2 rounded-2xl rounded-tl-none max-w-[85%] shadow-sm text-[15px]">
                      <span className="text-[#35cd96] text-xs font-bold block mb-0.5">Ceren</span>
                      Ben mesaideyim ya geceye kadar çalışıcam 😩
                    </div>
                  </motion.div>
                )}

                {step >= 4 && (
                  <motion.div key="msg-4" initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="flex justify-start">
                    <div className="bg-white text-[#111b21] px-3 py-2 rounded-2xl rounded-tl-none max-w-[85%] shadow-sm text-[15px]">
                      <span className="text-[#5bc0de] text-xs font-bold block mb-0.5">Can</span>
                      Valla çok yorgunum direkt yatıcam ben 😴
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* System Overlay takeover */}
              <AnimatePresence>
                {step >= 5 && (
                  <motion.div 
                    key="msg-5"
                    initial={{ opacity: 0, backdropFilter: "blur(0px)" }} 
                    animate={{ opacity: 1, backdropFilter: "blur(4px)" }} 
                    className="absolute inset-0 bg-ink/40 z-20 flex flex-col justify-end"
                  >
                    <motion.div 
                      initial={{ y: "100%" }} 
                      animate={{ y: 0 }} 
                      transition={{ type: "spring", damping: 25, stiffness: 200 }}
                      className="bg-white rounded-t-3xl p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] pb-8"
                    >
                      <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-6" />
                      <h2 className="text-2xl font-display font-bold text-ink mb-3 leading-tight">
                        Arkadaşlarını beklemek <br/>zorunda değilsin.
                      </h2>
                      <p className="text-ink-muted text-sm mb-6">
                        İster anında onaylı gruplarımıza katıl, istersen sana özel profesyonel ve güvenilir eşlikçinle harika vakit geçir. Seçim senin!
                      </p>
                      
                      <div className="flex flex-col gap-3">
                        <Link href="/#group-events" onClick={onClose} className="flex items-center justify-between bg-brand-600 text-white px-5 py-4 rounded-xl font-bold shadow-md hover:bg-brand-700 transition group">
                          <div className="flex items-center gap-3">
                            <Users size={20} className="text-brand-200" />
                            Toplu Etkinliklere Katıl
                          </div>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        
                        <Link href="/#apply" onClick={onClose} className="flex items-center justify-between bg-amber-50 border border-amber-200 text-amber-700 px-5 py-4 rounded-xl font-bold shadow-sm hover:bg-amber-100 transition group">
                          <div className="flex items-center gap-3">
                            <ShieldCheck size={20} className="text-amber-500" />
                            Premium Eşlikçi Çağır
                          </div>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
