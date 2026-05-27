"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function TypeformStyle() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", activity: "", datetime: "", gender: "" });
  const inputRef = useRef<HTMLInputElement>(null);

  const questions = [
    { id: "name", question: "Harika! Öncelikle size nasıl hitap edelim?", type: "text", placeholder: "Adınız Soyadınız" },
    { id: "email", question: `Memnun oldum ${formData.name || 'gizemli yabancı'}! E-posta adresinizi alabilir miyiz?`, type: "email", placeholder: "ornek@mail.com" },
    { id: "activity", question: "Antalya'da ne yapmak istersiniz?", type: "text", placeholder: "Örn: Konyaaltı'nda akşam yürüyüşü, Tenis..." },
    { id: "datetime", question: "Etkinlik ne zaman olacak?", type: "datetime-local", placeholder: "" },
    { id: "gender", question: "Eşlik edecek partneriniz için bir cinsiyet tercihiniz var mı?", type: "options", options: ["Kadın", "Erkek", "Fark Etmez"] }
  ];

  useEffect(() => {
    if (inputRef.current && questions[step]?.type !== "options") {
      inputRef.current.focus();
    }
  }, [step]);

  const handleNext = () => {
    if (step < questions.length) setStep(step + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && questions[step].type !== "options") {
       e.preventDefault();
       if (formData[questions[step].id as keyof typeof formData]) handleNext();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center shadow-soft border border-brand-100">
      <AnimatePresence mode="wait">
        {step < questions.length ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full"
          >
            <h3 className="text-2xl md:text-3xl font-display font-medium text-ink mb-8">
              <span className="text-brand-500 mr-4">{step + 1} &rarr;</span>
              {questions[step].question}
            </h3>

            {questions[step].type === "options" ? (
              <div className="flex flex-col gap-3">
                {questions[step].options?.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setFormData({ ...formData, [questions[step].id]: opt });
                      setTimeout(handleNext, 300);
                    }}
                    className={`text-left text-xl px-6 py-4 rounded-xl border-2 transition-all ${
                      formData.gender === opt ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 hover:border-brand-300 text-ink"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="relative">
                <input
                  ref={inputRef}
                  type={questions[step].type}
                  value={formData[questions[step].id as keyof typeof formData]}
                  onChange={(e) => setFormData({ ...formData, [questions[step].id]: e.target.value })}
                  onKeyDown={handleKeyDown}
                  placeholder={questions[step].placeholder}
                  className="w-full text-2xl md:text-3xl border-b-2 border-slate-200 bg-transparent py-4 outline-none transition-colors focus:border-brand-500 text-ink placeholder:text-slate-300"
                />
                <button 
                  onClick={handleNext}
                  disabled={!formData[questions[step].id as keyof typeof formData]}
                  className="absolute right-0 bottom-4 bg-brand-500 text-white p-2 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-brand-600 transition"
                >
                  <ArrowRight size={24} />
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} />
            </div>
            <h3 className="text-3xl font-display font-bold text-ink mb-4">Harika, hazırız!</h3>
            <p className="text-lg text-ink-muted mb-8">Bilgilerinizi aldık. En kısa sürede sizinle iletişime geçeceğiz.</p>
            <button className="bg-brand-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-700 transition" onClick={() => setStep(0)}>
              Başa Dön
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
