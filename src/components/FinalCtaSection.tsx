import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, CheckCircle2, Sparkles, Clock, Lock } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenEnrollment }) => {
  const openWhatsApp = () => {
    window.open('https://wa.link/n4ix2g', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-gradient-to-b from-slate-950 via-sky-950 to-slate-950 text-white py-20 lg:py-28 font-montserrat relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[600px] bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-10">
        
        {/* Eyebrow badge */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black uppercase tracking-widest shadow-xl">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Último Paso Para Cambiar Tu Futuro
        </span>

        {/* Main Title */}
        <h2 className="text-2xl sm:text-4xl lg:text-6xl font-black text-white tracking-tight leading-tight">
          Este es el momento. <br />
          <span className="text-amber-400">No el próximo lunes. No el próximo mes. Ahora.</span>
        </h2>

        {/* Story copy */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-10 border border-sky-800/80 shadow-2xl space-y-6 max-w-4xl mx-auto text-slate-200 text-sm sm:text-base leading-relaxed text-left">
          <p>
            Llevas tiempo cargando con esto. Tiempo postergando, tiempo pensando, tiempo esperando el momento perfecto.
          </p>
          <p className="font-bold text-white bg-slate-950 p-4 rounded-xl border border-slate-800">
            El momento perfecto no existe. Pero este momento — este, en el que tienes frente a ti una solución real, un programa estructurado, un equipo que te va a acompañar y un certificado oficial al final del camino — este momento es mejor que cualquier "después" que te hayas imaginado.
          </p>
          <p>
            En 90 días puedes estar en un lugar completamente diferente. Con tu certificado SEP en la mano. Con la puerta de la universidad abierta. Con la posibilidad de aplicar al puesto que siempre quisiste. Con la satisfacción de haber terminado lo que la vida interrumpió.
          </p>
          <p className="text-rose-300 font-semibold">
            O puedes estar exactamente donde estás hoy.
          </p>
          <p className="text-base sm:text-lg font-black text-amber-400 text-center pt-2">
            La diferencia entre esas dos versiones de tu futuro es la decisión que tomes en los próximos minutos.
          </p>
        </div>

        {/* Direct Action Box */}
        <div className="bg-gradient-to-r from-amber-500/20 via-sky-950 to-amber-500/20 rounded-3xl p-8 border-2 border-amber-400 shadow-2xl max-w-3xl mx-auto space-y-6">
          <p className="text-lg sm:text-2xl font-black text-white">
            👇 INSCRÍBETE AHORA AL PROGRAMA EXPRESS 90 DÍAS
          </p>

          <div className="grid sm:grid-cols-2 gap-4 text-left">
            <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/30">
              <span className="text-xs font-bold text-amber-400 uppercase block">Plan Express 90 Días</span>
              <span className="text-2xl font-black text-white">$1,860 <span className="text-xs text-slate-400">quincenal</span></span>
              <p className="text-[10px] text-slate-300 mt-1">El camino más rápido a tu certificado SEP.</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-sky-800">
              <span className="text-xs font-bold text-sky-400 uppercase block">Plan Flexible 6 Meses</span>
              <span className="text-2xl font-black text-white">$1,225 <span className="text-xs text-slate-400">quincenal</span></span>
              <p className="text-[10px] text-slate-300 mt-1">Pagos quincenales más reducidos.</p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onOpenEnrollment('express')}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm uppercase tracking-wider shadow-2xl shadow-amber-500/30 transition-all transform hover:-translate-y-1 cursor-pointer inline-flex items-center justify-center gap-3"
            >
              <span>[QUIERO MI CERTIFICADO OFICIAL — COMENZAR HOY]</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-300 pt-2">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Inscripción en línea
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Acceso inmediato
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Acompañamiento desde el día 1
            </span>
          </div>
        </div>

        {/* WhatsApp Questions Option */}
        <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs sm:text-sm text-slate-300">
            ¿Tienes preguntas antes de inscribirte? Nuestro equipo está disponible para orientarte sin ningún compromiso. Escríbenos y con gusto resolvemos cualquier duda.
          </p>
          <button
            onClick={openWhatsApp}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-bold border border-emerald-500/40 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Hablar con un Asesor por WhatsApp</span>
          </button>
        </div>

        {/* Final Signature */}
        <div className="pt-6 border-t border-slate-800 space-y-2">
          <p className="text-base sm:text-xl font-black text-amber-400">
            Tu certificado oficial te está esperando. Solo falta que tú des el primer paso.
          </p>
          <p className="text-sm font-bold text-white">
            Instituto IVIP — Gonzalo Valdez Valdez, Director Académico
          </p>
          <p className="text-xs font-semibold text-sky-400">
            Certificados con validez oficial ante la Secretaría de Educación Pública (SEP)
          </p>
        </div>

      </div>
    </section>
  );
};
