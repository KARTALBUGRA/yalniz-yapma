"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Star, MessageSquare, CheckCircle2, Users } from "lucide-react";
import { useState, useMemo } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { eventsData } from "@/data/events";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  eventId: number | null;
}

export function ReviewModal({ isOpen, onClose, onSuccess, eventId }: ReviewModalProps) {
  const { user, usersDb, addReview } = useAuthStore();
  
  const event = eventsData.find(e => e.id === eventId);
  const eventName = event?.title || "";

  const participants = useMemo(() => {
    if (!eventId || !user) return [];
    return Object.values(usersDb).filter(u => u.id !== user.id && u.joinedEvents.includes(eventId));
  }, [eventId, user, usersDb]);
  
  const [ratings, setRatings] = useState<Record<number, number>>({});
  const [comments, setComments] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Yorumları gerçek kullanıcılara (targetUserId) gönderiyoruz
    participants.forEach(p => {
      const rating = ratings[p.id as unknown as number];
      if (rating) {
        const commentText = comments[p.id as unknown as number] || "";
        addReview(p.email, user?.name || "İsimsiz Katılımcı", rating, commentText, eventName);
      }
    });

    setTimeout(() => {
      setIsSubmitted(false);
      onSuccess?.();
      onClose();
    }, 2000);
  };

  const setRating = (participantId: string, value: number) => {
    setRatings(prev => ({ ...prev, [participantId as unknown as number]: value }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition z-20"
          >
            <X size={18} />
          </button>

          <div className="bg-brand-600 p-6 text-center text-white shrink-0">
             <Star className="mx-auto mb-2 text-brand-200 fill-brand-200" size={32} />
             <h3 className="text-xl font-display font-bold mb-1">Katılımcıları Değerlendir</h3>
             <p className="text-brand-100 text-sm">
               {eventName} etkinliğindeki diğer üyeleri değerlendirerek topluluk güvenine katkıda bulunun.
             </p>
          </div>

          <div className="p-6 overflow-y-auto">
            {isSubmitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <CheckCircle2 className="text-green-500 w-16 h-16 mb-4" />
                <h3 className="text-xl font-bold text-ink mb-2">Teşekkürler!</h3>
                <p className="text-slate-600">Değerlendirmeleriniz topluluğumuzun güvenliği için kaydedildi.</p>
              </div>
            ) : participants.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                   <Users className="text-slate-400" size={32} />
                </div>
                <h3 className="text-xl font-bold text-ink mb-2">Kimse Yok</h3>
                <p className="text-slate-500 max-w-xs mx-auto">Bu etkinliğe şu an sizden başka katılan bir üye bulunamadı. Lütfen daha sonra tekrar deneyin.</p>
                <button onClick={onClose} className="mt-6 px-6 py-2.5 bg-brand-50 text-brand-700 font-bold rounded-xl hover:bg-brand-100 transition">
                  Kapat
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {participants.map(p => (
                  <div key={p.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <div className="font-bold text-ink mb-3">{p.name}</div>
                    
                    <div className="mb-4">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Puanınız (1-10)</label>
                      <div className="flex gap-1 flex-wrap">
                        {[1,2,3,4,5,6,7,8,9,10].map(num => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setRating(p.id, num)}
                            className={`w-8 h-8 rounded-full text-xs font-bold transition flex items-center justify-center ${
                              ratings[p.id as unknown as number] === num 
                                ? "bg-brand-600 text-white shadow-md" 
                                : "bg-white text-slate-600 border border-slate-200 hover:border-brand-500 hover:text-brand-600"
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        <MessageSquare size={14} /> Yorumunuz
                      </label>
                      <textarea 
                        rows={2}
                        placeholder="Örn: Çok komik ve eğlenceliydi..."
                        value={comments[p.id as unknown as number] || ""}
                        onChange={(e) => setComments(prev => ({ ...prev, [p.id as unknown as number]: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition text-sm resize-none"
                      />
                    </div>
                  </div>
                ))}

                <button 
                  type="submit"
                  disabled={Object.keys(ratings).length === 0}
                  className="w-full bg-ink text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition shadow-md disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                  Değerlendirmeleri Gönder
                </button>
                <p className="text-center text-xs text-slate-500">Sadece değerlendirmek istediğiniz kişilere puan verebilirsiniz.</p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
