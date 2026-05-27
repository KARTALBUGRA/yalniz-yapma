"use client";

import { LangSwitcher } from "@/components/LangSwitcher";
import { BRAND_DISPLAY, BRAND_LOGO } from "@/content/translations";
import { useI18n } from "@/lib/i18n";
import Link from "next/link";
import { useState } from "react";
import { HowItWorksModal } from "./HowItWorksModal";
import { AuthModal } from "./AuthModal";
import { EventSuccessModal } from "./EventSuccessModal";
import { InsufficientPointsModal } from "./InsufficientPointsModal";
import { NotificationsDropdown } from "./NotificationsDropdown";
import { useAuthStore } from "@/store/useAuthStore";
import { User, Ticket, LayoutDashboard } from "lucide-react";

export function Header() {
  const { t } = useI18n();
  const { isAuthenticated, user, openAuthModal, logout } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const links = [
    { id: "how", label: "Neden Bize İhtiyacın Var?", isModal: true },
    { href: "/#group-events", label: "Toplu Etkinlikler" },
    { href: "/#features", label: "Premium Hizmet" },
    { href: "/#faq", label: "S.S.S" },
  ];

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-brand-100/60 bg-sand-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="/" className="group flex items-center gap-2">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white shadow-soft transition group-hover:bg-brand-700"
            aria-hidden
          >
            {BRAND_LOGO}
          </span>
          <span className="font-display text-lg font-semibold leading-tight tracking-tight text-ink sm:text-xl">
            {BRAND_DISPLAY}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {links.map((link) => 
            link.isModal ? (
              <button
                key={link.id}
                onClick={() => setIsModalOpen(true)}
                className="text-sm font-medium text-ink-muted transition hover:text-brand-700"
              >
                {link.label}
              </button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-muted transition hover:text-brand-700"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitcher />
          
          {isAuthenticated && user ? (
            <div className="hidden sm:flex items-center gap-4">
              <a 
                href="/etkinliklerim" 
                className="flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition px-3 py-1.5 rounded-full hover:bg-brand-50"
              >
                <LayoutDashboard size={16} />
                Etkinliklerim
              </a>
              <Link href="/abonelik" className="flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full font-bold hover:bg-amber-200 transition">
                <Ticket size={18} />
                {user?.points} Puan
              </Link>
              
              <NotificationsDropdown />
              
              <Link href="/profilim" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition">
                <User size={20} />
              </Link>
              <button 
                onClick={logout}
                className="text-sm font-bold text-slate-500 hover:text-slate-800 transition"
              >
                Çıkış
              </button>
            </div>
          ) : (
            <button 
              onClick={openAuthModal}
              className="hidden sm:flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition"
            >
              <User size={16} />
              Giriş Yap
            </button>
          )}

          <a
            href="/#apply"
            className="hidden rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-700 sm:inline-block"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
    <HowItWorksModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    <AuthModal />
    <EventSuccessModal />
    <InsufficientPointsModal />
    </>
  );
}

