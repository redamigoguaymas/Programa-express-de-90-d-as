import React from 'react';
import { ShieldCheck, Award, HeartHandshake, CheckCircle2 } from 'lucide-react';

interface GuaranteeSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const GuaranteeSection: React.FC<GuaranteeSectionProps> = ({ onOpenEnrollment }) => {
  return (
    <section className="bg-gradient-to-b from-slate-950 via-sky-950 to-slate-950 text-white py-16 lg:py-24 border-b border-sky-900/40 font-montserrat relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-gradient-to-br from-slate-900 via-emerald-950/40 to-slate-900 rounded-3xl p-8 sm:p-12 border-2 border-emerald-500/50 shadow-2xl space-y-8 relative overflow-hidden text-center">
          
          <div className="mx-auto w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-xl">
            <ShieldCheck className="w-10 h-10" />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-black text-emerald-400 uppercase tracking-widest bg-emerald-950 px-3.5 py-1 rounded-full border border-emerald-800">
              Garantía de Certificado Oficial SEP
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Nuestra garantía es simple y poderosa
            </h2>
          </div>

          <div className="bg-slate-950/90 p-6 sm:p-8 rounded-2xl border border-emerald-500/40 space-y-4 text-slate-200 text-sm sm:text-lg leading-relaxed max-w-3xl mx-auto">
            <p className="font-bold text-emerald-300">
              Al concluir satisfactoriamente tus estudios y los trámites correspondientes dentro del Programa Express, obtendrás tu certificado con validez oficial ante la Secretaría de Educación Pública (SEP).
            </p>
            <p className="text-xs sm:text-base text-slate-300 font-normal">
              No es una promesa de marketing. Es una garantía estructural: el programa existe para llevarte exactamente a ese resultado. Cada módulo, cada asesor, cada recurso está diseñado con un solo objetivo en mente — que termines y que lo puedas demostrar con un documento legal.
            </p>
          </div>

          <p className="text-sm sm:text-base font-semibold text-slate-300 max-w-2xl mx-auto">
            El equipo del Instituto Virtual Internacional del Pacífico no gana cuando te inscribes. Gana cuando tú tienes tu certificado en la mano. Por eso cada persona que forma parte de este programa tiene el incentivo real de acompañarte hasta el final.
          </p>

          <div className="pt-2">
            <p className="text-lg sm:text-2xl font-black text-amber-400 tracking-tight">
              Tu inversión está respaldada por resultados, no por palabras.
            </p>
          </div>

          <button
            onClick={() => onOpenEnrollment('express')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-2xl transition-all cursor-pointer"
          >
            Inscribirme Bajo Esta Garantía
          </button>

        </div>

      </div>
    </section>
  );
};
