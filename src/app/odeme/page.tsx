"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { CreditCard, Lock, ShieldCheck } from "lucide-react";

function CheckoutForm() {
  const { isAuthenticated, addPoints } = useAuthStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "Standart";
  const [mounted, setMounted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (mounted && !isAuthenticated) {
      router.push("/abonelik");
    }
  }, [isAuthenticated, mounted, router]);

  if (!mounted || !isAuthenticated) return null;

  const planDetails = plan === "Standart" 
    ? { title: "Standart Paket", price: "200 ₺", points: 500, desc: "500 Etkinlik Puanı (5 Bilet)" }
    : plan === "Premium Aylık"
    ? { title: "Premium Aylık", price: "400 ₺", points: 9999, desc: "Sınırsız Puan (Limitsiz Katılım)" }
    : { title: "Premium Yıllık", price: "200 ₺ / Ay", points: 9999, desc: "Sınırsız Puan (Yıllık Faturalandırılır)" };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      addPoints(planDetails.points);
      router.push("/etkinliklerim");
    }, 1500);
  };

  return (
        <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Ödeme Formu */}
          <div>
            <h1 className="font-display text-3xl font-bold text-ink mb-6">Güvenli Ödeme</h1>
            <form onSubmit={handlePayment} className="space-y-6 bg-white p-8 rounded-3xl shadow-sm border border-brand-100">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Kart Üzerindeki İsim</label>
                <input required type="text" placeholder="Ad Soyad" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Kart Numarası</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input required type="text" placeholder="0000 0000 0000 0000" maxLength={19} className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Son Kullanma (AA/YY)</label>
                  <input required type="text" placeholder="MM/YY" maxLength={5} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">CVC</label>
                  <input required type="text" placeholder="123" maxLength={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition" />
                </div>
              </div>
              
              <button disabled={isProcessing} type="submit" className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold hover:bg-brand-700 transition shadow-md flex items-center justify-center gap-2 mt-4 disabled:opacity-70">
                {isProcessing ? "İşleniyor..." : `Ödemeyi Tamamla (${planDetails.price})`}
              </button>
              
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500 mt-4">
                <Lock size={14} /> 256-bit SSL Güvenli Ödeme Altyapısı
              </div>
            </form>
          </div>
          
          {/* Sipariş Özeti */}
          <div>
            <div className="bg-brand-50 p-8 rounded-3xl border border-brand-200 sticky top-24">
               <h3 className="font-bold text-xl text-ink mb-6">Sipariş Özeti</h3>
               
               <div className="flex justify-between items-center mb-4 pb-4 border-b border-brand-200/50">
                 <div>
                   <div className="font-bold text-ink">{planDetails.title}</div>
                   <div className="text-sm text-brand-700">{planDetails.desc}</div>
                 </div>
                 <div className="font-bold text-lg">{planDetails.price}</div>
               </div>
               
               <div className="flex justify-between items-center font-bold text-xl text-ink mb-8">
                 <span>Toplam</span>
                 <span>{planDetails.price}</span>
               </div>
               
               <div className="bg-white rounded-xl p-4 flex gap-3 text-sm text-slate-600 border border-brand-100 shadow-sm">
                 <ShieldCheck className="text-green-500 shrink-0" size={24} />
                 <div>Bu sayfa, puan yükleme işleminin ödeme aşamasını test edebilmeniz için hazırlanan bir prototiptir. Lütfen gerçek kart bilgisi girmeyiniz.</div>
               </div>
            </div>
          </div>
        </div>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-sand-50 py-12 md:py-24">
        <Suspense fallback={<div className="text-center py-24">Yükleniyor...</div>}>
          <CheckoutForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
