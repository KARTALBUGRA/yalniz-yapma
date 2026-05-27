"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Film, Music, CheckCircle2 } from "lucide-react";

export function BentoStyle() {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  const activities = [
    { id: "yemek", title: "Yemek / Kahve", icon: Coffee },
    { id: "sinema", title: "Sinema / Tiyatro", icon: Film },
    { id: "konser", title: "Konser / Etkinlik", icon: Music },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Sol Kolon: Bilgiler */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-display font-bold text-ink mb-2">Hemen Başvurun</h2>
            <p className="text-slate-500 mb-8">Bilgilerinizi doldurun, ilk etkinliğinizi birlikte planlayalım.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-ink mb-2">Adınız Soyadınız</label>
                <input type="text" className="w-full bg-sand-50 border border-slate-200 rounded-2xl px-4 py-3 focus:bg-white focus:border-brand-500 transition outline-none" placeholder="Adınız Soyadınız" />
              </div>
              <div>
                <label className="block text-sm font-bold text-ink mb-2">E-posta</label>
                <input type="email" className="w-full bg-sand-50 border border-slate-200 rounded-2xl px-4 py-3 focus:bg-white focus:border-brand-500 transition outline-none" placeholder="ornek@mail.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-ink mb-2">Tarih ve Saat</label>
                <input type="datetime-local" className="w-full bg-sand-50 border border-slate-200 rounded-2xl px-4 py-3 focus:bg-white focus:border-brand-500 transition outline-none" />
              </div>
            </div>
          </div>
          <button className="w-full mt-8 bg-brand-600 text-white py-4 rounded-2xl font-bold hover:bg-brand-700 transition shadow-md">
            Başvuruyu Tamamla
          </button>
        </div>

        {/* Sağ Kolon: Kartlar */}
        <div className="flex flex-col gap-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex-1">
            <h3 className="text-lg font-bold text-ink mb-4">Etkinlik Türü</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activities.map(act => (
                <button
                  key={act.id}
                  onClick={() => setSelectedActivity(act.id)}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                    selectedActivity === act.id ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-100 bg-slate-50 hover:border-brand-300 text-slate-600"
                  }`}
                >
                  <act.icon size={24} className="mb-2" />
                  <span className="text-sm font-medium text-center">{act.title}</span>
                </button>
              ))}
              <input type="text" placeholder="Diğer (Belirtiniz)" className="col-span-1 sm:col-span-3 mt-2 bg-sand-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 outline-none" />
            </div>
          </div>

          <div className="bg-brand-600 rounded-3xl p-6 shadow-sm text-white relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10"><CheckCircle2 size={120} /></div>
            <h3 className="text-lg font-bold mb-4 relative z-10">Partner Cinsiyet Tercihi</h3>
            <div className="grid grid-cols-3 gap-2 relative z-10">
              {["Kadın", "Erkek", "Farketmez"].map(g => (
                <button
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  className={`py-3 rounded-xl text-sm font-bold transition-all ${
                    selectedGender === g ? "bg-white text-brand-700 shadow-md" : "bg-white/20 hover:bg-white/30 text-white border border-white/30"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
