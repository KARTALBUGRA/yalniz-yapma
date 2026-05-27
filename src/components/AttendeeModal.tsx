"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Ticket } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect } from "react";

interface AttendeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  avatar: string | null;
  eventId: number | null;
  attendeeIndex: number | null;
}

export function AttendeeModal({ isOpen, onClose, avatar, eventId, attendeeIndex }: AttendeeModalProps) {
  const { isAuthenticated, openAuthModal } = useAuthStore();

  useEffect(() => {
    if (isOpen && !isAuthenticated) {
      onClose();
      openAuthModal();
    }
  }, [isOpen, isAuthenticated, onClose, openAuthModal]);

  if (!isOpen || !isAuthenticated || avatar === null || eventId === null || attendeeIndex === null) return null;

  // Deterministic mock veri üretimi (aynı avatar hep aynı profili versin diye)
  const seed = eventId * 10 + attendeeIndex;
  const mockEventCount = (seed % 15) + 2; // 2 ile 16 arası etkinlik
  
  const allHobbies = ["Tenis", "Şarap Tadımı", "Gastronomi", "Kampçılık", "Tiyatro", "Doğa Yürüyüşü", "Yoga & Pilates", "Kitap Kulübü", "Modern Sanat", "Fotoğrafçılık"];
  
  // Seed'e göre 3 farklı hobi seç
  const hobbies = Array.from(new Set([
    allHobbies[seed % allHobbies.length],
    allHobbies[(seed + 3) % allHobbies.length],
    allHobbies[(seed + 7) % allHobbies.length],
  ]));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition z-10"
          >
            <X size={18} />
          </button>

          <div className="bg-brand-50 p-8 pb-10 relative overflow-hidden flex flex-col items-center justify-center border-b border-brand-100">
             <motion.div 
               initial={{ scale: 0 }} 
               animate={{ scale: 1 }} 
               transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }}
               className="w-24 h-24 bg-white rounded-full text-5xl flex items-center justify-center shadow-lg mb-4 relative z-10 border-4 border-brand-100"
             >
               {avatar}
             </motion.div>
             <h3 className="text-xl font-display font-bold text-ink relative z-10 flex items-center gap-2">
                Anonim Üye <ShieldCheck className="text-green-500" size={20} />
             </h3>
             <p className="text-slate-500 text-sm font-medium relative z-10 mt-1">Kimlik gizliliği aktif</p>
          </div>

          <div className="p-8 relative z-20 bg-white space-y-6">
            
            {/* Güvenilirlik Özeti */}
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                <Ticket size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500 font-medium">Güvenilirlik Seviyesi</div>
                <div className="font-bold text-ink">{mockEventCount} Etkinliğe Katıldı</div>
              </div>
            </div>

            {/* İlgi Alanları */}
            <div>
              <h4 className="font-bold text-ink mb-3 text-sm uppercase tracking-wider">İlgi Alanları</h4>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby, i) => (
                  <span key={i} className="bg-brand-50 text-brand-700 px-3 py-1.5 rounded-lg text-sm font-bold border border-brand-100">
                    {hobby}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
