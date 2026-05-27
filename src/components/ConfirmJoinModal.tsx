"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Ticket, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { eventsData } from "@/data/events";

interface ConfirmJoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  eventId: number | null;
}

export function ConfirmJoinModal({ isOpen, onClose, onConfirm, eventId }: ConfirmJoinModalProps) {
  const { user } = useAuthStore();
  
  if (!isOpen || !eventId || !user) return null;

  const event = eventsData.find(e => e.id === eventId);
  if (!event) return null;

  const remainingPoints = user.points - 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition z-10"
          >
            <X size={18} />
          </button>

          <div className="p-8 pb-6 text-center">
            <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
               <Calendar size={32} />
            </div>
            <h3 className="text-2xl font-display font-bold text-ink mb-2">Emin misiniz?</h3>
            <p className="text-slate-500 font-medium text-sm px-4">
              Aşağıdaki etkinliğe katılım sağlamak üzeresiniz.
            </p>
          </div>

          <div className="bg-slate-50 border-y border-slate-100 p-6">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-4">
              <div className="font-bold text-ink mb-1 text-lg">{event.title}</div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Calendar size={16} className="text-brand-500" />
                {event.date}
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="text-slate-600 font-medium">İşlem Tutarı</div>
              <div className="font-bold text-amber-600 flex items-center gap-1">
                -100 Puan <Ticket size={14} />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm mt-2 pt-2 border-t border-slate-200">
              <div className="text-slate-600 font-medium">Kalan Bakiyeniz</div>
              <div className={`font-bold flex items-center gap-1 ${remainingPoints < 0 ? 'text-red-500' : 'text-ink'}`}>
                {remainingPoints} Puan <Ticket size={14} />
              </div>
            </div>
          </div>

          <div className="p-6 flex flex-col gap-3 bg-white">
            <button 
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="w-full bg-brand-600 text-white py-3.5 rounded-xl font-bold hover:bg-brand-700 transition shadow-md flex items-center justify-center gap-2"
            >
              Evet, Biletimi Kes <ArrowRight size={18} />
            </button>
            <button 
              onClick={onClose}
              className="w-full bg-slate-100 text-slate-700 py-3.5 rounded-xl font-bold hover:bg-slate-200 transition"
            >
              İptal Et
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
