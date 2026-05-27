"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

function Demo1Sparks() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Antalya'da hiçbir etkinliği YALNIZ YAPMA";
  const [sparks, setSparks] = useState<{id: number, left: number, top: number, vx: number, vy: number}[]>([]);
  const cursorRef = useRef<HTMLSpanElement>(null);
  let sparkCounter = 0;

  useEffect(() => {
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(fullText.slice(0, currentIndex + 1));
      currentIndex++;
      
      if (cursorRef.current && currentIndex % 2 === 0) {
        const rect = cursorRef.current.getBoundingClientRect();
        const newSparks = Array.from({length: 4}).map(() => ({
          id: sparkCounter++,
          left: rect.left + rect.width / 2,
          top: rect.top + Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 80,
          vy: (Math.random() - 0.5) * 80,
        }));
        setSparks(prev => [...prev, ...newSparks].slice(-30));
      }

      if (currentIndex >= fullText.length) {
        clearInterval(intervalId);
      }
    }, 60);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="relative w-full h-screen bg-ink flex items-center justify-center overflow-hidden">
       {sparks.map(s => (
         <motion.div
           key={s.id}
           initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
           animate={{ opacity: 0, x: s.vx, y: s.vy, scale: 0.1 }}
           transition={{ duration: 0.6, ease: "easeOut" }}
           className="absolute w-2 h-2 bg-brand-400 rounded-full blur-[1px] shadow-[0_0_10px_#38bdf8]"
           style={{ left: s.left, top: s.top }}
         />
       ))}
       <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white max-w-5xl text-center leading-tight z-10">
        {displayedText}
        <motion.span
          ref={cursorRef}
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
          className="inline-block w-[10px] md:w-[15px] h-[30px] sm:h-[40px] md:h-[50px] bg-brand-400 ml-1 sm:ml-2 align-middle shadow-[0_0_15px_rgba(56,189,248,0.8)]"
        />
      </h1>
      <p className="absolute bottom-10 text-brand-200">Seçenek 1: Dijital Kıvılcımlar (Sparks)</p>
    </div>
  );
}

function Demo2Glitch() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Antalya'da hiçbir etkinliği YALNIZ YAPMA";
  
  useEffect(() => {
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(fullText.slice(0, currentIndex + 1));
      currentIndex++;
      if (currentIndex >= fullText.length) clearInterval(intervalId);
    }, 60);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="relative w-full h-screen bg-ink flex items-center justify-center overflow-hidden">
       <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white max-w-5xl text-center leading-tight">
        {displayedText.split('').map((char, i) => {
           const isLast = i === displayedText.length - 1 && displayedText.length !== fullText.length;
           const charToRender = isLast && char !== ' ' 
              ? String.fromCharCode(33 + Math.floor(Math.random() * 60)) 
              : char;
              
           return (
             <motion.span 
               key={i} 
               initial={isLast ? { opacity: 0, color: '#38bdf8' } : false}
               animate={isLast ? { opacity: 1, color: '#ffffff' } : false}
               transition={{ duration: 0.1 }}
             >
                {charToRender}
             </motion.span>
           )
        })}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
          className="inline-block w-[10px] md:w-[15px] h-[30px] sm:h-[40px] md:h-[50px] bg-brand-400 ml-1 sm:ml-2 align-middle shadow-[0_0_15px_rgba(56,189,248,0.8)]"
        />
      </h1>
      <p className="absolute bottom-10 text-brand-200">Seçenek 2: Siber Şifre Çözümü (Matrix/Glitch)</p>
    </div>
  );
}

function Demo3Aura() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Antalya'da hiçbir etkinliği YALNIZ YAPMA";
  const [ripples, setRipples] = useState<{id: number, left: number, top: number}[]>([]);
  const cursorRef = useRef<HTMLSpanElement>(null);
  let rippleCounter = 0;

  useEffect(() => {
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(fullText.slice(0, currentIndex + 1));
      currentIndex++;
      
      if (currentIndex % 3 === 0 && cursorRef.current) {
        const rect = cursorRef.current.getBoundingClientRect();
        const newRipple = {
          id: rippleCounter++,
          left: rect.left + rect.width / 2,
          top: rect.top + rect.height / 2,
        };
        setRipples(prev => [...prev, newRipple].slice(-8));
      }

      if (currentIndex >= fullText.length) {
        clearInterval(intervalId);
      }
    }, 60);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="relative w-full h-screen bg-ink flex items-center justify-center overflow-hidden">
       {ripples.map(r => (
         <motion.div
           key={r.id}
           initial={{ opacity: 0.6, scale: 0.2 }}
           animate={{ opacity: 0, scale: 3 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="absolute w-24 h-24 border border-brand-400 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.4)] pointer-events-none"
           style={{ left: r.left - 48, top: r.top - 48 }}
         />
       ))}
       <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white max-w-5xl text-center leading-tight z-10">
        {displayedText}
        <motion.span
          ref={cursorRef}
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
          className="inline-block w-[10px] md:w-[15px] h-[30px] sm:h-[40px] md:h-[50px] bg-brand-400 ml-1 sm:ml-2 align-middle shadow-[0_0_15px_rgba(56,189,248,0.8)]"
        />
      </h1>
      <p className="absolute bottom-10 text-brand-200">Seçenek 3: Enerji Halkaları (Aura Ripples)</p>
    </div>
  );
}

export default function TypingDemos() {
  const [active, setActive] = useState(1);
  const [key, setKey] = useState(0); 
  
  return (
    <div className="w-full h-screen relative bg-ink">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex gap-4 bg-white/10 backdrop-blur-md p-2 rounded-full shadow-soft border border-brand-800">
        {[1, 2, 3].map(num => (
          <button 
            key={num} 
            onClick={() => { setActive(num); setKey(k => k + 1); }}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition ${active === num ? 'bg-brand-500 text-white shadow-[0_0_15px_rgba(56,189,248,0.5)]' : 'text-brand-200 hover:bg-brand-900/50'}`}
          >
            Seçenek {num}
          </button>
        ))}
        <button 
          onClick={() => setKey(k => k + 1)}
          className="px-6 py-2 rounded-full text-sm font-semibold transition text-white bg-slate-800 hover:bg-slate-700 ml-4 border border-slate-600"
        >
          Tekrar Oynat ↻
        </button>
      </div>
      
      {active === 1 && <Demo1Sparks key={key} />}
      {active === 2 && <Demo2Glitch key={key} />}
      {active === 3 && <Demo3Aura key={key} />}
    </div>
  );
}
