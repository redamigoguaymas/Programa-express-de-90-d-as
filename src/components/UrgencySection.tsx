import React from 'react';
import { AlertTriangle, Clock, Users, ArrowRight, ShieldCheck } from 'lucide-react';

interface UrgencySectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const UrgencySection: React.FC<UrgencySectionProps> = ({ onOpenEnrollment }) => {
  return (
    <section className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 text-white py-16 lg:py-20 border-b border-sky-800/60 font-montserrat relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-black uppercase tracking-widest animate-pulse">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          Oportunidad & Cohorte Limitada
        </div>

        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Por qué actuar hoy importa más de lo que crees
        </h2>

        <div className="grid sm:grid-cols-3 gap-4 text-left">
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-sky-900/80 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Tiempo Perdido</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Cada quincena que pasa sin tu certificado es una quincena de diferencia salarial que no recuperas. Es una convocatoria que se cierra sin ti.
            </p>
          </div>

          <div className="bg-slate-950/80 p-5 rounded-2xl border border-sky-900/80 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
              <Users className="w-4 h-4 shrink-0" />
              <span>Cupos de Asesoría</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              La capacidad de acompañamiento personalizado de nuestros asesores es limitada para garantizar la calidad. Cuando el grupo se llena, los inicios se retrasan.
            </p>
          </div>

          <div className="bg-slate-950/80 p-5 rounded-2xl border border-sky-900/80 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Precio de Lanzamiento</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Las condiciones especiales de inscripción que ves hoy en esta página no están garantizadas si regresas días después.
            </p>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 rounded-3xl border border-amber-500/40 max-w-3xl mx-auto space-y-4 shadow-xl">
          <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
            Llevas tiempo diciéndote que lo harás. Hoy tienes frente a ti la forma de hacerlo de verdad. Y la única diferencia entre los que cambian su situación y los que siguen esperando es la decisión de actuar cuando la oportunidad está ahí.
          </p>
          <p className="text-lg sm:text-2xl font-black text-amber-400 uppercase tracking-wide">
            La oportunidad está aquí. La decisión es tuya.
          </p>
        </div>

        <button
          onClick={() => onOpenEnrollment('express')}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-2xl transition-all cursor-pointer"
        >
          <span>TOMAR LA DECISIÓN HOY — INSCRIBIRME</span>
          <ArrowRight className="w-5 h-5" />
        </button>

      </div>
    </section>
  );
};
