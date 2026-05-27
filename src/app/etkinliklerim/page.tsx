"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuthStore } from "@/store/useAuthStore";
import { eventsData } from "@/data/events";
import { Calendar, MapPin, Ticket } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ReviewModal } from "@/components/ReviewModal";

export default function MyEventsPage() {
  const { user, isAuthenticated, openAuthModal } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
  const [evaluatedEvents, setEvaluatedEvents] = useState<number[]>([]);

  const openReviewModal = (eventId: number) => {
    setSelectedEventId(eventId);
    setIsReviewModalOpen(true);
  };

  const joinedEvents = user?.joinedEvents || [];

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated && mounted) {
      router.push("/");
      setTimeout(() => openAuthModal(), 500);
    }
  }, [isAuthenticated, router, openAuthModal, mounted]);

  if (!mounted || !isAuthenticated) return null;

  const myEvents = eventsData.filter(e => joinedEvents.includes(e.id));
  const upcomingEvents = myEvents.filter(e => !e.isPast);
  const pastEvents = myEvents.filter(e => e.isPast);

  return (
    <>
      <Header />
      <ReviewModal 
        isOpen={isReviewModalOpen} 
        onClose={() => setIsReviewModalOpen(false)} 
        onSuccess={() => {
          if (selectedEventId) setEvaluatedEvents(prev => [...prev, selectedEventId]);
        }}
        eventId={selectedEventId} 
      />
      <main className="min-h-screen bg-sand-50 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-12">
            <h1 className="font-display text-4xl font-bold text-ink mb-4">Etkinliklerim</h1>
            <p className="text-lg text-ink-muted">Katıldığınız ve bilet aldığınız tüm etkinlikleri buradan takip edebilirsiniz.</p>
          </div>

          {myEvents.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-brand-100">
              <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Ticket className="text-brand-500" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-ink mb-3">Henüz Bir Etkinliğe Katılmadınız</h2>
              <p className="text-ink-muted mb-8 max-w-md mx-auto">Hediye puanlarınızla veya aboneliğinizle hemen ilk etkinliğinize kayıt olun ve sosyalleşmeye başlayın.</p>
              <Link href="/#group-events" className="inline-flex bg-brand-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-brand-700 transition shadow-md">
                Etkinlikleri Keşfet
              </Link>
            </div>
          ) : (
            <>
              {upcomingEvents.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                  {upcomingEvents.map(event => (
                    <div key={event.id} className="bg-white rounded-3xl p-6 shadow-sm border border-brand-100 flex flex-col h-full hover:shadow-md transition">
                      <div className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-wider">
                        {event.category}
                      </div>
                      <h3 className="text-xl font-bold text-ink mb-4">{event.title}</h3>
                      <div className="space-y-3 mb-8 flex-1">
                        <div className="flex items-center gap-3 text-ink-muted text-sm">
                          <Calendar size={18} className="text-brand-500 shrink-0" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-ink-muted text-sm">
                          <MapPin size={18} className="text-brand-500 shrink-0" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-slate-100 flex gap-2">
                         <button className="flex-1 bg-ink text-white py-2.5 rounded-lg font-bold text-sm hover:bg-slate-800 transition">Yol Tarifi Al</button>
                         <button className="flex-1 bg-brand-50 text-brand-700 py-2.5 rounded-lg font-bold text-sm hover:bg-brand-100 transition">Bileti Gör</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {pastEvents.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink mb-6">Geçmiş Etkinliklerim</h2>
                  <div className="space-y-4">
                    {pastEvents.map(event => (
                      <div key={event.id} className="bg-white rounded-3xl p-6 shadow-sm border border-brand-100 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center shrink-0">
                            <Calendar size={20} />
                          </div>
                          <div>
                            <h3 className="font-bold text-ink text-lg">{event.title}</h3>
                            <p className="text-sm text-slate-500">{event.date}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => openReviewModal(event.id)}
                          disabled={evaluatedEvents.includes(event.id)}
                          className={`w-full md:w-auto px-6 py-3 rounded-xl font-bold transition shadow-md ${
                            evaluatedEvents.includes(event.id)
                              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                              : "bg-brand-600 text-white hover:bg-brand-700"
                          }`}
                        >
                          {evaluatedEvents.includes(event.id) ? "Değerlendirildi ✔" : "Katılımcıları Değerlendir"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
