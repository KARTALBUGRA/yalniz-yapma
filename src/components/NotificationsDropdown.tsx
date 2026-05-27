"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, Check, BellRing } from "lucide-react";
import { useAuthStore, Notification } from "@/store/useAuthStore";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export function NotificationsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, markNotificationAsRead, markAllNotificationsAsRead } = useAuthStore();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  const notifications = user.notifications || [];
  
  const handleNotificationClick = (notif: Notification) => {
    if (!notif.read) markNotificationAsRead(notif.id);
    if (notif.link) {
      setIsOpen(false);
      router.push(notif.link);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-brand-50 hover:text-brand-700 transition"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white shadow-sm" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-80 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50"
          >
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-ink">Bildirimler</h3>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllNotificationsAsRead}
                  className="text-xs text-brand-600 font-semibold hover:text-brand-800 transition"
                >
                  Tümünü Okundu İşaretle
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                    <BellRing className="text-slate-300" size={24} />
                  </div>
                  <p className="text-slate-500 text-sm">Henüz bildiriminiz bulunmuyor.</p>
                </div>
              ) : (
                <div className="flex flex-col">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      onClick={() => handleNotificationClick(notif)}
                      className={`p-4 border-b border-slate-50 transition cursor-pointer flex gap-3 ${notif.read ? 'bg-white opacity-70 hover:bg-slate-50' : 'bg-brand-50/30 hover:bg-brand-50/50'}`}
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${notif.read ? 'bg-transparent' : 'bg-brand-500'}`} />
                      <div>
                        <h4 className={`text-sm font-bold ${notif.read ? 'text-slate-700' : 'text-ink'}`}>{notif.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{notif.message}</p>
                        <span className="text-[10px] text-slate-400 mt-2 block">
                          {new Date(notif.date).toLocaleDateString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
