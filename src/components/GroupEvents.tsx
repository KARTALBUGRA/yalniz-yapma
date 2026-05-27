"use client";
import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight, Check } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { eventsData } from "@/data/events";
import { AttendeeModal } from "./AttendeeModal";
import { ConfirmJoinModal } from "./ConfirmJoinModal";
import { useState } from "react";

export function GroupEvents() {
  const { t } = useI18n();
  const [selectedAttendee, setSelectedAttendee] = useState<{ avatar: string; eventId: number; index: number } | null>(null);
  const [confirmEventId, setConfirmEventId] = useState<number | null>(null);
  const { user, isAuthenticated, openAuthModal, deductPoints, joinEvent, openSuccessModal, openPointsModal } = useAuthStore();
  const router = useRouter();

  const joinedEvents = user?.joinedEvents || [];

  const initiateJoinEvent = (eventId: number) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    
    if (joinedEvents.includes(eventId)) return;

    if (user && user.points < 100) {
      openPointsModal();
      return;
    }

    setConfirmEventId(eventId);
  };

  const confirmAndJoin = () => {
    if (!confirmEventId) return;
    
    const success = deductPoints(100);
    if (success) {
      joinEvent(confirmEventId);
      openSuccessModal(confirmEventId);
    } else {
      openPointsModal();
    }
    setConfirmEventId(null);
  };

  const events = eventsData;

  return (
    <section id="group-events" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
           <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase mb-4 inline-block">Topluluk Etkinlikleri</span>
           <h2 className="text-4xl md:text-5xl font-display font-bold text-ink mb-4">{t.groupEvents.title}</h2>
           <p className="text-lg text-ink-muted max-w-2xl mx-auto">{t.groupEvents.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, index) => {
            const isFull = event.filledSpots >= event.totalSpots;
            
            return (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="bg-sand-50 rounded-3xl p-6 border border-slate-200 hover:border-brand-300 transition-colors flex flex-col justify-between group shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-white text-ink-muted text-xs font-bold px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                      {event.category}
                    </span>
                    {isFull ? (
                       <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded-full border border-red-200">Dolu</span>
                    ) : (
                       <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full border border-green-200">
                         {t.groupEvents.spotsLeft.replace('{n}', String(event.totalSpots - event.filledSpots))}
                       </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-ink mb-4">{event.title}</h3>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center text-sm text-slate-600 gap-3">
                      <Calendar size={18} className="text-brand-500" />
                      <span className="font-medium">{event.date}</span>
                    </div>
                    <div className="flex items-center text-sm text-slate-600 gap-3">
                      <MapPin size={18} className="text-brand-500" />
                      <span className="font-medium">{event.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-5 border-t border-slate-200 flex items-center justify-between">
                  <div className="flex -space-x-2 relative z-10">
                    {event.avatars.map((avatar, i) => (
                      <button 
                        key={i} 
                        onClick={() => setSelectedAttendee({ avatar, eventId: event.id, index: i })}
                        className="w-8 h-8 rounded-full border-2 border-white bg-brand-100 flex items-center justify-center text-sm shadow-sm hover:scale-110 hover:z-20 transition cursor-pointer"
                        title="Katılımcı Analizi"
                      >
                        {avatar}
                      </button>
                    ))}
                    {event.totalSpots - event.filledSpots > 0 && (
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-slate-50 text-xs font-bold text-slate-400 z-0 relative">
                        +{event.totalSpots - event.avatars.length}
                      </span>
                    )}
                  </div>
                  
                  {joinedEvents.includes(event.id) ? (
                    <div className="flex items-center gap-2 text-green-700 font-bold text-sm bg-green-100 px-4 py-2 rounded-full border border-green-200">
                      <Check size={16} />
                      Katıldın
                    </div>
                  ) : (
                    <button 
                      onClick={() => initiateJoinEvent(event.id)}
                      disabled={isFull} 
                      className={`flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-white font-bold text-sm transition-all shadow-sm ${!isFull ? "hover:scale-105 hover:bg-brand-700 hover:shadow-md cursor-pointer" : "cursor-not-allowed opacity-90"}`}
                    >
                      Katıl <span className="hidden sm:inline">(100 Puan)</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-20 bg-brand-50 rounded-3xl p-8 md:p-12 border border-brand-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10">
            <h3 className="text-3xl font-display font-bold text-ink mb-2">Aboneliği Başlat, <span className="text-brand-600">{t.groupEvents.joinFree}</span>!</h3>
            <p className="text-lg text-ink-muted">Aylık sabit ücretle kulübümüze katılın, her hafta yeni insanlarla tanışın.</p>
          </div>
          
          <div className="relative z-10">
            <Link href="/abonelik" className="inline-block text-center bg-brand-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-700 transition shadow-lg hover:shadow-xl hover:-translate-y-1 w-full md:w-auto">
              Kulübe Katıl - 200 ₺/Ay'dan Başlayan Fiyatlarla
            </Link>
          </div>
        </div>
      </div>
      
      <AttendeeModal 
        isOpen={selectedAttendee !== null}
        onClose={() => setSelectedAttendee(null)}
        avatar={selectedAttendee?.avatar || null}
        eventId={selectedAttendee?.eventId || null}
        attendeeIndex={selectedAttendee?.index || null}
      />
      
      <ConfirmJoinModal 
        isOpen={confirmEventId !== null}
        onClose={() => setConfirmEventId(null)}
        onConfirm={confirmAndJoin}
        eventId={confirmEventId}
      />
    </section>
  );
}
