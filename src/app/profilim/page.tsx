"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuthStore } from "@/store/useAuthStore";
import { eventsData } from "@/data/events";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Check, ShieldCheck, Ticket, Star, User as UserIcon, UserCircle, Crown, AlertTriangle, ShieldAlert } from "lucide-react";
import { VerificationModal } from "@/components/VerificationModal";

const AVAILABLE_HOBBIES = [
  "Kitap Okumak", "Seyahat Etmek", "Müzik Dinlemek", "Film & Dizi İzlemek", "Yemek Yapmak / Gastronomi",
  "Spor & Fitness", "Fotoğrafçılık", "Doğa Yürüyüşü (Trekking)", "Video Oyunları", "Resim & Sanat",
  "Dans Etmek", "Yoga & Meditasyon", "Bisiklete Binmek", "Bahçe İşleri", "Yüzme",
  "Alışveriş", "Tiyatro & Müzikal", "Kampçılık", "Şarap & Kahve Tadımı", "Yabancı Dil Öğrenmek"
];

const AVATARS: Record<string, string[]> = {
  "Kadın": [
    "https://api.dicebear.com/9.x/notionists/svg?seed=Adam",
    "https://api.dicebear.com/9.x/notionists/svg?seed=Isla",
    "https://api.dicebear.com/9.x/notionists/svg?seed=Brian"
  ],
  "Erkek": [
    "https://api.dicebear.com/9.x/notionists/svg?seed=Ian",
    "https://api.dicebear.com/9.x/notionists/svg?seed=Henry",
    "https://api.dicebear.com/9.x/notionists/svg?seed=David"
  ],
  "Belirtmek İstemiyorum": [
    "/avatars/ironman.png",
    "/avatars/wonder-woman.png",
    "/avatars/spiderman.png",
    "/avatars/black-widow.png",
    "/avatars/batman.png",
    "/avatars/catwoman.png"
  ]
};

export default function ProfilePage() {
  const { user, isAuthenticated, updateProfile } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const [selectedGender, setSelectedGender] = useState<string>("Belirtmek İstemiyorum");
  const [selectedAvatar, setSelectedAvatar] = useState<string>("");
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState("");
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (mounted && !isAuthenticated) {
      router.push("/");
    } else if (mounted && user) {
      setSelectedHobbies(user.hobbies || []);
      if (user.gender) setSelectedGender(user.gender);
      if (user.avatar) setSelectedAvatar(user.avatar);
    }
  }, [isAuthenticated, mounted, router, user]);

  if (!mounted || !user) return null;

  const toggleHobby = (hobby: string) => {
    if (selectedHobbies.includes(hobby)) {
      setSelectedHobbies(selectedHobbies.filter(h => h !== hobby));
      setError("");
    } else {
      if (selectedHobbies.length < 5) {
        setSelectedHobbies([...selectedHobbies, hobby]);
        setError("");
      } else {
        setError("Vitrinizi sade tutmak adına en fazla 5 özel ilgi alanı seçebilirsiniz.");
      }
    }
    setIsSaved(false);
  };

  const saveProfile = () => {
    updateProfile(selectedHobbies, selectedGender, selectedAvatar);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const attendedEvents = eventsData.filter(e => user.joinedEvents?.includes(e.id));
  
  // İsim gizliliği (Örn: Ahmet Y.)
  const getDisplayName = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    if (parts.length < 2) return fullName;
    const last = parts.pop();
    return `${parts.join(' ')} ${last?.charAt(0)}.`;
  };
  const displayName = getDisplayName(user.name);

  const avgRating = user.reviews?.length 
    ? (user.reviews.reduce((acc, curr) => acc + curr.rating, 0) / user.reviews.length).toFixed(1)
    : "Yeni";

  return (
    <>
      <Header />
      <VerificationModal isOpen={isVerificationModalOpen} onClose={() => setIsVerificationModalOpen(false)} />
      <main className="min-h-screen bg-sand-50 py-24">
        <div className="max-w-4xl mx-auto px-6">
          {!user.isVerified && (
            <div className="mb-8 p-6 bg-red-50 border-2 border-red-100 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center shrink-0">
                  <ShieldAlert size={24} />
                </div>
                <div>
                  <h3 className="text-red-900 font-bold text-lg">Hesabınız Doğrulanmadı!</h3>
                  <p className="text-red-700 text-sm mt-1">
                    Gerçek bir eşlikçi olduğunuzu kanıtlamak için hesabınızı NVI üzerinden doğrulayın. Doğrulama yapan herkese <strong className="font-bold">100 Etkinlik Puanı (1 Ücretsiz Bilet)</strong> hediye!
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsVerificationModalOpen(true)}
                className="w-full sm:w-auto shrink-0 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition"
              >
                Hemen Doğrula
              </button>
            </div>
          )}

          <div className="mb-8">
             <h1 className="font-display text-4xl font-bold text-ink mb-4">Profilim</h1>
             <p className="text-lg text-ink-muted">Gizliliğiniz bizim için önemlidir. Bilgileriniz güvenle saklanır, diğer kullanıcılar sizi sadece aşağıdaki künyenizle tanır.</p>
          </div>

          {/* Profil Künyesi (Önizleme) */}
          <div className="bg-gradient-to-br from-[#111b21] to-black rounded-[2rem] p-8 text-white mb-12 shadow-2xl relative overflow-hidden border border-brand-500/30">
             <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-500/10 blur-[80px] rounded-full pointer-events-none" />
             
             <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                <div className="w-32 h-32 bg-slate-100 rounded-full border-2 border-brand-400 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.2)] overflow-hidden">
                   {selectedAvatar ? (
                     <img src={selectedAvatar} alt="Profil Avatarı" className="w-full h-full object-cover" />
                   ) : (
                     <UserIcon size={56} className="text-slate-400" />
                   )}
                </div>
                
                <div className="flex-1 text-center md:text-left">
                   <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                     <h2 className="text-3xl font-display font-bold text-white">{displayName}</h2>
                     <div className="bg-brand-500/20 border border-brand-500/50 px-3 py-1 rounded-full flex items-center gap-1">
                        <Crown size={14} className="text-brand-400" />
                        <span className="text-brand-300 text-xs font-bold">{attendedEvents.length} Güven Puanı</span>
                     </div>
                   </div>
                   
                   <p className="text-white/50 text-sm mb-4">{selectedGender !== "Belirtmek İstemiyorum" ? selectedGender : "Cinsiyet Gizli"}</p>
                   
                   <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                     {selectedHobbies.length === 0 ? (
                       <span className="text-white/30 text-sm italic">Henüz hobi eklemediniz...</span>
                     ) : (
                       selectedHobbies.map(h => (
                         <span key={h} className="bg-white/10 border border-white/20 text-white/90 px-3 py-1.5 rounded-xl text-xs font-medium">
                           {h}
                         </span>
                       ))
                     )}
                   </div>
                </div>
             </div>
             
             <div className="absolute top-4 right-6 text-[10px] font-bold tracking-widest text-white/30 uppercase">
               Herkese Açık Görünüm
             </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              {/* Profil Ayarları (Cinsiyet + Hobi) */}
              <div className="bg-white p-8 rounded-3xl border border-brand-100 shadow-sm">
                <h2 className="text-xl font-bold text-ink mb-6">Künye Ayarları</h2>
                
                <div className="mb-8">
                  <label className="block text-sm font-bold text-ink mb-3">Cinsiyet</label>
                  <div className="flex flex-wrap gap-3">
                    {["Kadın", "Erkek", "Belirtmek İstemiyorum"].map(g => (
                      <button
                        key={g}
                        onClick={() => { 
                          setSelectedGender(g); 
                          if (g !== selectedGender) setSelectedAvatar(""); 
                          setIsSaved(false); 
                        }}
                        className={`px-5 py-2.5 rounded-xl font-medium text-sm transition border ${
                          selectedGender === g 
                            ? "bg-ink text-white border-ink shadow-md" 
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-bold text-ink mb-3">Avatar Seçimi</label>
                  <div className="flex flex-wrap gap-4">
                    {AVATARS[selectedGender]?.map((avatarUrl, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setSelectedAvatar(avatarUrl); setIsSaved(false); }}
                        className={`relative w-20 h-20 rounded-full border-4 transition-all overflow-hidden bg-slate-100 ${
                          selectedAvatar === avatarUrl 
                            ? "border-brand-500 shadow-[0_0_15px_rgba(212,175,55,0.4)]" 
                            : "border-transparent hover:border-slate-300"
                        }`}
                      >
                        <img src={avatarUrl} alt={`Avatar ${idx}`} className="w-full h-full relative z-10" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-bold text-ink">İlgi Alanları (En fazla 5)</label>
                    {error && (
                      <span className="text-red-500 text-xs font-medium flex items-center gap-1 animate-pulse">
                        <AlertTriangle size={14} /> {error}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-3">
                  {AVAILABLE_HOBBIES.map(hobby => {
                    const isSelected = selectedHobbies.includes(hobby);
                    return (
                      <button
                        key={hobby}
                        onClick={() => toggleHobby(hobby)}
                        className={`px-4 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 border ${
                          isSelected 
                            ? "bg-brand-600 text-white border-brand-600 shadow-md" 
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {isSelected && <Check size={16} />}
                        {hobby}
                      </button>
                    )
                  })}
                </div>
              </div>

                <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">{selectedHobbies.length}/5 Seçildi</span>
                  <button 
                    onClick={saveProfile}
                    className="bg-ink text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition"
                  >
                    {isSaved ? "Kaydedildi ✔" : "Değişiklikleri Kaydet"}
                  </button>
                </div>
              </div>
            </div>

            {/* Sağ Sütun: Güvenilirlik & Geçmiş */}
            <div className="space-y-6">
              <div className="bg-brand-50 p-6 rounded-3xl border border-brand-200 text-center">
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-brand-100">
                   <ShieldCheck className="text-green-500" size={32} />
                 </div>
                 <h3 className="font-bold text-lg text-ink mb-1">Sosyal Güven Puanı</h3>
                 <p className="text-brand-700 text-sm mb-4">Etkinliklerde diğer katılımcıların size verdiği oyların ortalamasıdır.</p>
                 <div className="text-3xl font-display font-bold text-brand-900">
                   {avgRating} <span className="text-base text-brand-700 font-medium">/ 10</span>
                 </div>
                 <div className="text-xs text-brand-600 mt-2">{user.reviews?.length || 0} Değerlendirme</div>
              </div>

              {/* Hakkımdaki Değerlendirmeler */}
              <div className="bg-white p-6 rounded-3xl border border-brand-100 shadow-sm">
                <h3 className="font-bold text-lg text-ink mb-4 flex items-center gap-2">
                  <Star size={20} className="text-brand-500" /> Hakkımdaki Yorumlar
                </h3>
                {!user.reviews || user.reviews.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">Henüz hakkınızda bir değerlendirme yapılmadı.</p>
                ) : (
                  <div className="space-y-4">
                    {user.reviews.map(review => (
                      <div key={review.id} className="text-sm border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start mb-1">
                          <div className="font-bold text-ink">{review.authorName}</div>
                          <div className="flex items-center gap-1 bg-brand-50 text-brand-700 px-2 py-0.5 rounded font-bold text-xs">
                            <Star size={12} className="fill-brand-500 text-brand-500" />
                            {review.rating}/10
                          </div>
                        </div>
                        <div className="text-slate-600 text-sm italic">"{review.comment}"</div>
                        <div className="text-slate-400 text-xs mt-2 flex justify-between">
                          <span>{review.eventName}</span>
                          <span>{new Date(review.date).toLocaleDateString('tr-TR')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>


              <div className="bg-white p-6 rounded-3xl border border-brand-100 shadow-sm">
                <h3 className="font-bold text-lg text-ink mb-4 flex items-center gap-2">
                  <Ticket size={20} className="text-brand-500" /> Etkinlik Geçmişi
                </h3>
                {attendedEvents.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">Henüz bir etkinliğe katılmadınız.</p>
                ) : (
                  <div className="space-y-3">
                    {attendedEvents.map(e => (
                      <div key={e.id} className="text-sm border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                        <div className="font-bold text-ink">{e.title}</div>
                        <div className="text-slate-500 text-xs mt-1">{e.date}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Özel Eşlikçi Talepleri */}
              <div className="bg-white p-6 rounded-3xl border border-brand-100 shadow-sm">
                <h3 className="font-bold text-lg text-ink mb-4 flex items-center gap-2">
                  <Star size={20} className="text-amber-500" /> Özel Eşlikçi Talepleri
                </h3>
                {!user.companionRequests || user.companionRequests.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">Henüz bir premium eşlikçi talebiniz yok.</p>
                ) : (
                  <div className="space-y-4">
                    {user.companionRequests.map(req => (
                      <div key={req.id} className="text-sm border border-slate-100 rounded-xl p-4 bg-slate-50 relative overflow-hidden">
                        <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-bold rounded-bl-xl ${req.status === 'Fiyat Teklifi Bekleniyor' || req.status === 'Onay Bekliyor' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                          {req.status}
                        </div>
                        <div className="font-bold text-ink pr-16">{req.concept}</div>
                        <div className="text-slate-500 text-xs mt-2 flex justify-between items-center">
                          <span className="flex items-center gap-1 font-medium bg-white px-2 py-1 rounded-md border border-slate-200">{req.hours} Saat</span>
                        </div>
                        <div className="text-slate-400 text-[10px] mt-3 border-t border-slate-200 pt-2">
                          Talep Tarihi: {new Date(req.createdAt).toLocaleString('tr-TR')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
