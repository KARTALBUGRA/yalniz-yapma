"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, CalendarCheck } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { eventsData } from "@/data/events";
import Link from "next/link";

export function EventSuccessModal() {
  const { isSuccessModalOpen, closeSuccessModal, successEventId } = useAuthStore();
  
  const event = eventsData.find(e => e.id === successEventId);

  if (!isSuccessModalOpen || !event) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative text-center"
        >
          <div className="bg-green-50 p-8 pb-12 relative overflow-hidden flex flex-col items-center justify-center border-b border-green-100">
             <div className="absolute top-0 right-0 w-32 h-32 bg-green-200/50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
             <div className="absolute top-0 left-0 w-32 h-32 bg-green-200/30 rounded-full blur-2xl -translate-y-1/2 -translate-x-1/2" />
             
             <motion.div 
               initial={{ scale: 0 }} 
               animate={{ scale: 1, rotate: 360 }} 
               transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }}
               className="w-20 h-20 bg-green-500 rounded-full text-white flex items-center justify-center shadow-lg mb-4 relative z-10"
             >
               <CheckCircle size={40} />
             </motion.div>
             <h3 className="text-2xl font-display font-bold text-green-800 relative z-10">Tebrikler!</h3>
             <p className="text-green-700/80 font-medium relative z-10">Katılımınız Onaylandı</p>
          </div>

          <div className="p-8 -mt-6 relative z-20">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-4 mb-6">
              <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Biletiniz Kesildi</div>
              <div className="font-bold text-ink text-lg">{event.title}</div>
              <div className="text-sm text-brand-600 font-medium flex items-center justify-center gap-1 mt-1">
                <CalendarCheck size={14} />
                {event.date}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link 
                href="/etkinliklerim"
                onClick={closeSuccessModal}
                className="w-full bg-brand-600 text-white py-3.5 rounded-xl font-bold hover:bg-brand-700 transition shadow-md flex items-center justify-center gap-2"
              >
                Etkinlik Detaylarına Git
              </Link>
              <button 
                onClick={closeSuccessModal}
                className="w-full bg-slate-100 text-slate-700 py-3.5 rounded-xl font-bold hover:bg-slate-200 transition"
              >
                Kapat
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
