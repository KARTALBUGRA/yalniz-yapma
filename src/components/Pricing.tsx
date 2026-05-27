"use client";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Standart",
    price: "200 ₺",
    period: "/ ay",
    description: "Sosyalleşmeye yeni başlayanlar için ideal başlangıç.",
    features: [
      "500 Etkinlik Puanı Yükler (5 Etkinlik)",
      "Kişiselleştirilmiş etkinlik önerileri",
      "Kulüp içi mesajlaşma",
      "Standart müşteri desteği"
    ],
    cta: "Puan Satın Al",
    popular: false,
  },
  {
    name: "Premium Aylık",
    price: "400 ₺",
    period: "/ ay",
    description: "Hiçbir etkinliği kaçırmak istemeyenler için sınırsız erişim.",
    features: [
      "Sınırsız Puan (Limitsiz Katılım)",
      "Öncelikli rezervasyon hakkı",
      "VIP etkinliklere özel davet",
      "7/24 öncelikli müşteri desteği"
    ],
    cta: "Limitsiz'e Geç",
    popular: true,
  },
  {
    name: "Premium Yıllık",
    price: "200 ₺",
    period: "/ ay",
    billing: "Yıllık 2.400 ₺ faturalandırılır (%50 İndirim)",
    description: "Uzun vadeli sosyalleşmek isteyenler için en avantajlı plan.",
    features: [
      "Sınırsız Puan (Limitsiz Katılım)",
      "Sürpriz etkinlik biletleri",
      "Yıllık ekstra indirimler",
      "Her ay 1 kez ücretsiz özel eşlikçi hizmeti"
    ],
    cta: "Fırsatı Yakala",
    popular: false,
  }
];

import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";

export function Pricing() {
  const { isAuthenticated, openAuthModal } = useAuthStore();
  const router = useRouter();
  
  const handlePurchase = (tierName: string) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    
    // Redirect to checkout instead of instantly giving points
    router.push(`/odeme?plan=${encodeURIComponent(tierName)}`);
  };

  return (
    <section className="py-24 bg-brand-50 relative overflow-hidden min-h-screen flex flex-col justify-center" id="pricing">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-200/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink mb-4">Size Uygun Planı Seçin</h2>
          <p className="text-lg text-ink-muted">Aylık veya yıllık abonelikle şehrin en dinamik sosyal kulübüne katılın.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 border flex flex-col ${tier.popular ? 'border-brand-500 shadow-xl md:scale-105 z-10' : 'border-brand-200 shadow-md'}`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  En Çok Tercih Edilen
                </div>
              )}
              <h3 className="text-xl font-bold text-ink mb-2">{tier.name}</h3>
              <p className="text-sm text-ink-muted mb-6 h-10">{tier.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-display font-bold text-ink">{tier.price}</span>
                <span className="text-ink-muted">{tier.period}</span>
                {tier.billing && <p className="text-xs text-brand-600 font-bold mt-2">{tier.billing}</p>}
                {!tier.billing && <div className="h-6"></div>}
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={18} className="text-brand-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-ink">{feature}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => handlePurchase(tier.name)} className={`w-full py-3 rounded-xl font-bold transition-all ${tier.popular ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-md hover:shadow-lg' : 'bg-brand-50 text-brand-700 hover:bg-brand-100'}`}>
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
