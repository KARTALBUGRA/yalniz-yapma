"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Ticket, X } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";

export function InsufficientPointsModal() {
  const { isPointsModalOpen, closePointsModal } = useAuthStore();
  const router = useRouter();

  if (!isPointsModalOpen) return null;

  const handleNavigate = () => {
    closePointsModal();
    router.push("/abonelik");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative text-center"
        >
          <button 
            onClick={closePointsModal}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition z-10"
          >
            <X size={18} />
          </button>

          <div className="bg-amber-50 p-8 pb-10 relative overflow-hidden flex flex-col items-center justify-center border-b border-amber-100">
             <motion.div 
               initial={{ scale: 0 }} 
               animate={{ scale: 1 }} 
               transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }}
               className="w-20 h-20 bg-amber-500 rounded-full text-white flex items-center justify-center shadow-lg mb-4 relative z-10"
             >
               <Ticket size={40} />
             </motion.div>
             <h3 className="text-2xl font-display font-bold text-amber-900 relative z-10">Yetersiz Puan!</h3>
             <p className="text-amber-800/80 font-medium relative z-10 mt-1">Bu etkinlik için yeterli biletiniz bulunmuyor.</p>
          </div>

          <div className="p-8 relative z-20 bg-white">
            <p className="text-slate-600 mb-6 font-medium">Abonelik paketlerimizden birini seçerek puan kazanabilir ve etkinliklere hız kesmeden katılabilirsiniz.</p>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleNavigate}
                className="w-full bg-amber-600 text-white py-3.5 rounded-xl font-bold hover:bg-amber-700 transition shadow-md flex items-center justify-center gap-2"
              >
                Puan Satın Al
              </button>
              <button 
                onClick={closePointsModal}
                className="w-full bg-slate-100 text-slate-700 py-3.5 rounded-xl font-bold hover:bg-slate-200 transition"
              >
                İptal
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
