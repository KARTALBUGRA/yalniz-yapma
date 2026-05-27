"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VerificationModal({ isOpen, onClose }: VerificationModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { user, verifyAccount } = useAuthStore();
  
  const [tckn, setTckn] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  if (!isOpen || !user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (tckn.length !== 11 || birthYear.length !== 4) {
      setError("Lütfen geçerli bir T.C. Kimlik No ve Doğum Yılı giriniz.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/verify-tckn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tckn, name: user.name, birthYear })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSuccessMessage("Doğrulama başarılı! 100 Etkinlik Puanı kazandınız.");
        verifyAccount(tckn);
        setTimeout(() => {
          resetAndClose();
        }, 2000);
      } else {
        setError("Bilgileriniz Nüfus Müdürlüğü (NVİ) kayıtlarıyla eşleşmedi. Lütfen kontrol edip tekrar deneyiniz.");
      }
    } catch (err) {
      setError("Doğrulama servisine şu an ulaşılamıyor. Lütfen daha sonra tekrar deneyin.");
    }
    
    setIsLoading(false);
  };

  const resetAndClose = () => {
    setTckn("");
    setBirthYear("");
    setError("");
    setSuccessMessage("");
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative"
        >
          <button 
            onClick={resetAndClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition z-20"
          >
            <X size={18} />
          </button>

          <div className="bg-slate-800 p-6 text-center text-white relative overflow-hidden">
             <ShieldCheck className="mx-auto mb-2 text-green-400" size={32} />
             <h3 className="text-xl font-display font-bold mb-1">Hesabınızı Doğrulayın</h3>
             <p className="text-slate-300 text-xs mt-2 px-2">
               Nüfus ve Vatandaşlık İşleri (NVİ) servisi aracılığıyla kimliğinizi ücretsiz doğrulayın ve anında 100 Puan kazanın.
             </p>
          </div>

          <div className="p-8">
            {successMessage ? (
              <div className="py-8 text-center flex flex-col items-center justify-center">
                <CheckCircle2 className="text-green-500 w-16 h-16 mb-4" />
                <h3 className="text-xl font-bold text-ink mb-2">Harika!</h3>
                <p className="text-slate-600">{successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-xl mb-4 border border-blue-100">
                  Girilen bilgiler {user.name} adı ile eşleştirilecektir. Bilgileriniz asla saklanmaz.
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">T.C. Kimlik Numarası</label>
                  <input 
                    type="text" 
                    maxLength={11}
                    required
                    value={tckn}
                    onChange={(e) => setTckn(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition"
                    placeholder="11 Haneli Kimlik Numaranız"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Doğum Yılı</label>
                  <input 
                    type="text" 
                    maxLength={4}
                    required
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition"
                    placeholder="Örn: 1990"
                  />
                </div>

                {error && (
                  <div className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-xl border border-red-100">
                    {error}
                  </div>
                )}

                <button 
                  type="submit"
                  disabled={isLoading}
                  className={`w-full text-white py-4 mt-2 rounded-xl font-bold transition shadow-md flex items-center justify-center gap-2 ${isLoading ? 'bg-brand-400 cursor-not-allowed' : 'bg-brand-600 hover:bg-brand-700'}`}
                >
                  {isLoading ? <><Loader2 size={18} className="animate-spin" /> Doğrulanıyor...</> : "NVI ile Doğrula"}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
