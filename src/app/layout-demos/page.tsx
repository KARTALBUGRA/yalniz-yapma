"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, Film, Coffee, Shield, CheckCircle, Smartphone } from "lucide-react";

// Option 1: Storytelling
function StorytellingMock() {
  return (
    <div className="w-full max-w-5xl mx-auto py-20 px-4">
      <div className="text-center mb-24">
        <h1 className="text-5xl font-bold text-ink mb-6">Neden Yalnız Yapasın Ki?</h1>
        <p className="text-xl text-ink-muted max-w-2xl mx-auto">Sınırları kaldırın. Antalya'da yeni insanlarla profesyonel, şeffaf ve güvenli bir şekilde sosyalleşin.</p>
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
        <div className="flex-1 space-y-6">
          <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center"><Film size={24}/></div>
          <h2 className="text-4xl font-bold text-ink">Ortak İlgi Alanları</h2>
          <p className="text-lg text-ink-muted leading-relaxed">Sinema, tiyatro veya sadece bir kahve... Sizinle aynı aktiviteyi yapmak isteyen onaylı profillerle eşleşin. Klasik tasarım, Apple ürün tanıtımları gibi okuması keyifli ve akıcıdır.</p>
        </div>
        <div className="flex-1 w-full">
          <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-soft relative border border-slate-300">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-200/50 to-white/50" />
            <div className="absolute inset-0 flex items-center justify-center text-brand-800 font-semibold text-lg px-8 text-center">Büyük Görsel / Fotoğraf Alanı</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row-reverse items-center gap-16">
        <div className="flex-1 space-y-6">
          <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center"><Shield size={24}/></div>
          <h2 className="text-4xl font-bold text-ink">%100 Güvenli ve Profesyonel</h2>
          <p className="text-lg text-ink-muted leading-relaxed">Kimlik ve referans kontrolünden geçmiş profesyonel kadro. Metinlerin ve görsellerin bir sağda bir solda olması (Zikzak tasarım) güven verir ve duygusal bağ kurar.</p>
        </div>
        <div className="flex-1 w-full">
          <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-soft relative border border-slate-300">
            <div className="absolute inset-0 bg-gradient-to-bl from-slate-200 to-slate-50" />
            <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-semibold text-lg px-8 text-center">Güvenlik İllüstrasyonu Alanı</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Option 2: Bento Box
function BentoBoxMock() {
  return (
    <div className="w-full max-w-6xl mx-auto py-20 px-4">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-ink mb-6">Sosyal Hayatınızı Yeniden Tanımlayın</h1>
        <p className="text-xl text-ink-muted max-w-2xl mx-auto">Aktivite eşliğinde yeni standart. Güvenli, şeffaf, anında eşleşme. Tüm bilgileri bir bakışta görün.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
        {/* Büyük Kutu */}
        <div className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-brand-50 to-white rounded-3xl p-10 border border-brand-200 shadow-soft flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-brand-500 text-white rounded-2xl flex items-center justify-center mb-6"><CheckCircle size={24}/></div>
            <h2 className="text-3xl font-bold text-ink mb-4">Onaylı Şirket Kadrosu</h2>
            <p className="text-lg text-ink-muted max-w-md">Tüm eşlikçilerimiz mülakat, kimlik ve referans kontrollerinden geçer. Bu kutucuklar Vercel ve Apple'ın kullandığı modern tasarım trendidir.</p>
          </div>
          <div className="mt-8 h-48 bg-white/60 rounded-2xl border border-brand-200 backdrop-blur-sm flex items-center justify-center text-brand-600 font-semibold shadow-sm">
            (Profil / Eşleşme Animasyonu Alanı)
          </div>
        </div>

        {/* Küçük Kutu 1 */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:shadow-md hover:border-brand-300">
          <Film className="text-brand-500 mb-4" size={32}/>
          <h3 className="text-xl font-bold text-ink mb-2">Sanat & Eğlence</h3>
          <p className="text-slate-600 text-sm">Konser, tiyatro, sinema etkinlikleri için anında eşlikçi bul.</p>
        </div>

        {/* Küçük Kutu 2 */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:shadow-md hover:border-brand-300">
          <Coffee className="text-brand-500 mb-4" size={32}/>
          <h3 className="text-xl font-bold text-ink mb-2">Kahve & Sohbet</h3>
          <p className="text-slate-600 text-sm">Sadece bir kahve eşliğinde yeni insanlarla tanış ve sohbet et.</p>
        </div>
      </div>
    </div>
  )
}

// Option 3: App-Like
function AppLikeMock() {
  return (
    <div className="w-full max-w-6xl mx-auto py-20 px-4 flex flex-col items-center">
      <div className="flex flex-col lg:flex-row items-center gap-16 w-full mb-20">
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-5xl lg:text-6xl font-bold text-ink mb-6 leading-tight">Tek Tıkla<br/><span className="text-brand-500">Aktivite Arkadaşın</span> Hazır</h1>
          <p className="text-xl text-ink-muted mb-8">Uygulama pratikliğinde sistem. Telefon ekranına benzeyen interaktif ve yenilikçi bir tasarım sunar.</p>
          <button className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-700 transition shadow-soft">
            Hemen Başla
          </button>
        </div>
        
        <div className="flex-1 flex justify-center lg:justify-end w-full relative">
          <div className="w-[320px] h-[650px] bg-white rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-7 bg-slate-800 rounded-b-3xl mx-auto w-1/3 z-20"></div>
            
            <div className="p-6 pt-12 h-full bg-slate-50 flex flex-col">
              <h3 className="font-bold text-xl mb-6 text-ink">Aktivite Seç</h3>
              <div className="space-y-4">
                {[
                  { icon: Film, title: "Sinema" },
                  { icon: Coffee, title: "Kahve" },
                  { icon: Mic, title: "Konser" },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 cursor-pointer hover:border-brand-500 transition">
                    <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center"><item.icon size={20}/></div>
                    <span className="font-semibold text-ink">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -left-4 md:-left-12 top-32 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
          >
            <Shield className="text-emerald-500"/>
            <div>
              <p className="text-xs text-slate-500">%100 Güvenli</p>
              <p className="font-bold text-sm text-ink">Onaylı Profil</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default function LayoutDemos() {
  const [active, setActive] = useState(1);
  
  return (
    <div className="min-h-screen bg-sand-50 relative">
      {/* Yapışkan Navigasyon */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 px-4">
          <span className="font-bold text-slate-700 mr-4 hidden md:block">Konsept Seçin:</span>
          <button onClick={() => setActive(1)} className={`px-6 py-2 rounded-full font-semibold transition text-sm sm:text-base ${active === 1 ? 'bg-brand-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>1. Hikaye Anlatıcılığı</button>
          <button onClick={() => setActive(2)} className={`px-6 py-2 rounded-full font-semibold transition text-sm sm:text-base ${active === 2 ? 'bg-brand-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>2. Bento Box (Önerilen)</button>
          <button onClick={() => setActive(3)} className={`px-6 py-2 rounded-full font-semibold transition text-sm sm:text-base ${active === 3 ? 'bg-brand-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>3. Uygulama Vitrini</button>
        </div>
      </div>
      
      {/* İçerik */}
      <div className="pb-20 pt-10">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {active === 1 && <StorytellingMock />}
          {active === 2 && <BentoBoxMock />}
          {active === 3 && <AppLikeMock />}
        </motion.div>
      </div>
    </div>
  );
}
