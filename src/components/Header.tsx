import React, { useState, useEffect } from 'react';
import { IvipLogo } from './IvipLogo';
import { ShieldCheck, MessageCircle, Clock, ChevronRight, PhoneCall } from 'lucide-react';

interface HeaderProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenEnrollment }) => {
  const [scrolled, setScrolled] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 52 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { minutes: 15, seconds: 0 };
      });
    }, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const openWhatsApp = () => {
    window.open('https://wa.link/n4ix2g', '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Top Banner - Urgency & SEP Notice */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800 text-center font-montserrat font-medium flex flex-wrap items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1.5 bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full">
          <Clock className="w-3.5 h-3.5 animate-pulse" />
          Cohorte Express esta semana
        </span>
        <span className="hidden sm:inline text-slate-300 font-semibold text-xs">
          Certificación Oficial SEP | 100% En Línea
        </span>
        <div className="flex items-center gap-1.5 font-bold text-amber-400">
          <span className="text-[11px] uppercase tracking-wider text-slate-400">Cierra en:</span>
          <span className="bg-slate-950 px-2 py-0.5 rounded text-amber-400 font-mono text-xs border border-slate-800">
            {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 font-montserrat ${
          scrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-xl py-3 border-b border-slate-800'
            : 'bg-slate-900 py-4 border-b border-slate-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <IvipLogo variant="compact" size="md" />
          </a>

          {/* Desktop Nav Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="#beneficios"
              className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors"
            >
              Beneficios
            </a>
            <a
              href="#como-funciona"
              className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors"
            >
              Cómo Funciona
            </a>
            <a
              href="#testimonios"
              className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors"
            >
              Testimonios
            </a>
            <a
              href="#planes"
              className="text-xs font-bold uppercase tracking-widest text-amber-400 hover:text-amber-300 transition-colors"
            >
              Planes de Pago
            </a>
            <a
              href="#faq"
              className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors"
            >
              Preguntas
            </a>
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <button
              onClick={openWhatsApp}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-bold border border-emerald-500/40 transition-all cursor-pointer"
              title="Atención por WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Directo</span>
            </button>

            <button
              onClick={() => onOpenEnrollment('express')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-widest shadow-md transition-all cursor-pointer"
            >
              <span>Inscribirme Ahora</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
