"use client";

import { Faq } from "@/components/Faq";
import { PageMeta } from "@/components/PageMeta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { GroupEvents } from "@/components/GroupEvents";
import { BentoGrid } from "@/components/BentoGrid";
import { CompanionRequest } from "@/components/CompanionRequest";
import { Marquee } from "@/components/Marquee";
import { SplashScreen } from "@/components/SplashScreen";
import { AnimatePresence } from "framer-motion";
import { useState, useEffect, useLayoutEffect } from "react";

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function LandingPage() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAutoDismiss, setIsAutoDismiss] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("splash_seen")) {
      setIsAutoDismiss(true);
      setShowSplash(false);
    }
  }, []);

  useEffect(() => {
    if (showSplash) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showSplash]);

  const handleDismiss = () => {
    setShowSplash(false);
    sessionStorage.setItem("splash_seen", "true");
  };

  return (
    <>
      <PageMeta />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (sessionStorage.getItem("splash_seen")) {
              document.documentElement.classList.add('splash-seen');
            }
          `,
        }}
      />
      {isAutoDismiss ? null : (
        <AnimatePresence>
          {showSplash && (
            <SplashScreen onDismiss={handleDismiss} />
          )}
        </AnimatePresence>
      )}
      <Header />
      <main>
        <Hero isActive={!showSplash} />
        <GroupEvents />
        <BentoGrid />
        <CompanionRequest />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
