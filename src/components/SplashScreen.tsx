"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Popcorn, Mic, Film, Coffee, Music, Gamepad2, Utensils, Bike, Ticket } from "lucide-react";

interface SplashScreenProps {
  onDismiss: () => void;
}

const ICONS = [Popcorn, Mic, Film, Coffee, Music, Gamepad2, Utensils, Bike, Ticket];

export function SplashScreen({ onDismiss }: SplashScreenProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [showButton, setShowButton] = useState(false);
  const fullText = "Antalya'da hiçbir etkinliği YALNIZ YAPMA";
  
  const [sparks, setSparks] = useState<{id: number, left: number, top: number, vx: number, vy: number, Icon: any, rot: number, color: string}[]>([]);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const sparkCounter = useRef(0);

  // Simgelerin arka planda kaybolmaması için beyaz ve çok açık mavi tonları
  const colors = ["#ffffff", "#e0f2fe", "#bae6fd"];

  useEffect(() => {
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(fullText.slice(0, currentIndex + 1));
      currentIndex++;

      // Simgelerin daha az ve öz çıkması için frekansı düşürdük (her 4 harfte 1 tane)
      if (cursorRef.current && currentIndex % 4 === 0 && currentIndex < fullText.length) {
        const rect = cursorRef.current.getBoundingClientRect();
        
        const newSparks = [{
          id: sparkCounter.current++,
          left: rect.left + rect.width / 2,
          top: rect.top + rect.height / 2,
          vx: (Math.random() - 0.5) * 150, // Daha az sağa sola saçılma
          vy: -(Math.random() * 80 + 80),  // Daha nazik bir sıçrama
          Icon: ICONS[Math.floor(Math.random() * ICONS.length)],
          rot: (Math.random() - 0.5) * 90, // Çok yavaş ve anlaşılır bir dönüş
          color: colors[Math.floor(Math.random() * colors.length)],
        }];
        
        // Ekranda aynı anda çok fazla simge olmasını engelleyip karmaşayı bitiriyoruz (Maksimum 10)
        setSparks(prev => [...prev, ...newSparks].slice(-10)); 
      }

      if (currentIndex >= fullText.length) {
        clearInterval(intervalId);
        setTimeout(() => setShowButton(true), 600);
      }
    }, 60);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="splash-container fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-ink px-4 text-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.12),transparent_70%)] pointer-events-none" />
      
      {sparks.map(s => (
         <motion.div
           key={s.id}
           initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 0 }}
           animate={{ 
             opacity: [0, 1, 1, 0], 
             x: s.vx, 
             y: [0, s.vy, s.vy + 100, s.vy + 300], 
             rotate: s.rot, 
             scale: [0, 1, 1, 0.8] 
           }}
           transition={{ duration: 2, ease: "easeOut" }}
           className="absolute pointer-events-none"
           style={{ left: s.left, top: s.top, color: s.color }}
         >
           {/* Simgeleri daha büyük (w-10 h-10) ve daha kalın (strokeWidth={2.5}) yaptık */}
           <s.Icon className="w-8 h-8 md:w-12 md:h-12 drop-shadow-[0_0_12px_rgba(255,255,255,0.6)]" strokeWidth={2.5} />
         </motion.div>
       ))}

      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-5xl leading-tight z-10">
        {displayedText}
        <motion.span
          ref={cursorRef}
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
          className="inline-block w-[10px] md:w-[15px] h-[30px] sm:h-[40px] md:h-[50px] bg-brand-400 ml-1 sm:ml-2 align-middle shadow-[0_0_15px_rgba(56,189,248,0.8)]"
        />
      </h1>

      <AnimatePresence>
        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-16 z-10"
          >
            <button
              onClick={onDismiss}
              className="rounded-full bg-brand-500 px-8 py-4 text-lg font-bold text-white shadow-[0_0_40px_rgba(14,165,233,0.4)] transition-all hover:bg-brand-400 hover:scale-105 active:scale-95"
            >
              Hadi Başlayalım
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
