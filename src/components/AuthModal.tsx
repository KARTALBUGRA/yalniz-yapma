"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";

export function AuthModal() {
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthModalOpen, closeAuthModal, login, register } = useAuthStore();
  
  const [isLogin, setIsLogin] = useState(false);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [kvkkAccepted, setKvkkAccepted] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleBasicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      const success = login(email);
      if (success) {
        resetAndClose();
      } else {
        setError("Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.");
      }
    } else {
      if (!kvkkAccepted) {
        setError("Lütfen KVKK Aydınlatma Metnini onaylayınız.");
        return;
      }
      
      const result = register(name, email);
      if (!result.success) {
        setError(result.error || "Kayıt işlemi başarısız.");
        return;
      }
      
      setSuccessMessage("Kayıt başarılı! Yönlendiriliyorsunuz...");
      setTimeout(() => {
        resetAndClose();
      }, 1500);
    }
  };

  const resetAndClose = () => {
    setIsLogin(false);
    setName("");
    setEmail("");
    setError("");
    setSuccessMessage("");
    setKvkkAccepted(false);
    closeAuthModal();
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

          {!isLogin && (
            <div className="bg-brand-600 p-6 text-center text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
               <ShieldAlert className="mx-auto mb-2 text-brand-200" size={32} />
               <h3 className="text-xl font-display font-bold mb-1">Aramıza Katılın</h3>
               <p className="text-brand-100 text-sm">Sadece 10 saniyede üye olun ve güvenilir topluluğumuzla sosyalleşmeye başlayın.</p>
            </div>
          )}

          <div className="p-8">
            <h2 className="text-2xl font-bold text-ink mb-6">
              {isLogin ? "Tekrar Hoş Geldiniz" : "Bilgilerinizi Girin"}
            </h2>

            {successMessage && (
              <div className="mb-6 p-3 bg-green-50 text-green-700 text-sm rounded-xl font-medium text-center border border-green-200">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleBasicSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Adınız Soyadınız</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition"
                    placeholder="Gerçek Adınız Soyadınız"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">E-posta Adresiniz</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition"
                  placeholder="ornek@mail.com"
                />
              </div>

              {!isLogin && (
                <div className="flex items-start gap-2 mt-2">
                  <input 
                    type="checkbox" 
                    id="kvkk" 
                    checked={kvkkAccepted}
                    onChange={(e) => setKvkkAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                  />
                  <label htmlFor="kvkk" className="text-xs text-slate-500 leading-tight">
                    Kişisel verilerimin güvenlik amacıyla işlenmesini onaylıyor, <a href="#" className="text-brand-600 hover:underline">KVKK Aydınlatma Metnini</a> ve <a href="#" className="text-brand-600 hover:underline">Kullanıcı Sözleşmesini</a> kabul ediyorum.
                  </label>
                </div>
              )}

              {error && (
                <div className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-xl border border-red-100">
                  {error}
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-ink text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition shadow-md mt-4"
              >
                {isLogin ? "Giriş Yap" : "Üye Ol"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600">
              {isLogin ? "Hesabınız yok mu?" : "Zaten üye misiniz?"}
              <button 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
                className="ml-2 font-bold text-brand-600 hover:text-brand-700"
              >
                {isLogin ? "Hemen Üye Olun" : "Giriş Yapın"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
