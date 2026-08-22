import React from 'react';
import { ChevronRight, MessageCircle, ShieldCheck } from 'lucide-react';

interface StickyMobileCtaProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const StickyMobileCta: React.FC<StickyMobileCtaProps> = ({ onOpenEnrollment }) => {
  const openWhatsApp = () => {
    window.open('https://wa.link/n4ix2g', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-sky-800/80 p-3 shadow-2xl font-montserrat">
      <div className="max-w-md mx-auto flex items-center gap-2">
        
        {/* WhatsApp Icon */}
        <button
          onClick={openWhatsApp}
          className="p-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 shrink-0 cursor-pointer"
          title="WhatsApp Directo"
        >
          <MessageCircle className="w-5 h-5" />
        </button>

        {/* Enrollment Button */}
        <button
          onClick={() => onOpenEnrollment('express')}
          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-between cursor-pointer"
        >
          <div className="text-left">
            <span className="block leading-none">INSCRIBIRME HOY</span>
            <span className="text-[9px] font-bold text-slate-900 opacity-90">$1,860 quincenal | SEP Oficial</span>
          </div>
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
};
