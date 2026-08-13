import React, { useState } from 'react';
import { Check, ShieldCheck, Zap, Sparkles, HelpCircle, ArrowRight, TrendingUp } from 'lucide-react';

interface PricingSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenEnrollment }) => {
  const [selectedLevel, setSelectedLevel] = useState<'prepa' | 'secundaria'>('prepa');

  return (
    <section id="planes" className="bg-slate-950 text-white py-16 lg:py-24 border-b border-sky-900/40 font-montserrat relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/30">
            Planes de Inversión Accesibles
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Lo que vale este certificado — y lo que cuesta obtenerlo aquí
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-medium">
            Una inversión que se paga sola con la primera mejora salarial o laboral.
          </p>
        </div>

        {/* ROI Salary Increase Callout */}
        <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 rounded-3xl p-6 sm:p-8 border border-sky-500/40 shadow-2xl mb-12 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/40 shrink-0">
              <TrendingUp className="w-10 h-10" />
            </div>
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-lg font-black text-amber-400">
                Retorno de Inversión (ROI) Garantizado
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                La diferencia salarial promedio entre una persona sin preparatoria y una con preparatoria concluida en México es de entre <strong className="text-emerald-400">$3,000 y $8,000 pesos mensuales</strong>. Eso significa que en el primer año con tu certificado, la diferencia en ingresos puede superar los <strong className="text-emerald-400">$36,000 a $96,000 pesos</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Level Selector */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-sky-800/80 inline-flex items-center gap-2">
            <button
              onClick={() => setSelectedLevel('prepa')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                selectedLevel === 'prepa' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Nivel Preparatoria
            </button>
            <button
              onClick={() => setSelectedLevel('secundaria')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                selectedLevel === 'secundaria' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Nivel Secundaria
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch mb-12">
          
          {/* Plan Express 90 Días (Popular) */}
          <div className="bg-gradient-to-b from-slate-900 via-sky-950/80 to-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-amber-400 shadow-2xl relative flex flex-col justify-between space-y-6">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-[11px] uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
              🔥 PLAN MÁS POPULAR — RUTA RÁPIDA
            </div>

            <div className="space-y-6 pt-2">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  PLAN EXPRESS 90 DÍAS
                </h3>
                <p className="text-xs text-sky-300 font-semibold mt-1">
                  Obtén tu certificado oficial en solo 3 meses
                </p>
              </div>

              {/* Price Display */}
              <div className="bg-slate-950/90 p-4 rounded-2xl border border-amber-500/30">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-amber-400">$1,860</span>
                  <span className="text-xs font-bold text-slate-300 uppercase">/ quincenal</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Pagos cómodos quincenales durante los 90 días del programa.
                </p>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                El programa completo en 90 días. Acceso a todo el contenido, asesoría académica, acompañamiento en trámites, bonos incluidos y el camino más rápido a tu certificado.
              </p>

              {/* Inclusions */}
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Acceso total 24/7 a la plataforma de estudio</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Contenido oficial alineado a programas SEP</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Asesoría académica personalizada</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Acompañamiento en trámites oficiales SEP</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-amber-300 font-bold">3 Bonos Exclusivos GRATIS ($5,750 valor)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400 font-bold">Garantía de Certificado Oficial SEP</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onOpenEnrollment('express')}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-xl hover:shadow-amber-500/40 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>INSCRIBIRME POR $1,860 QUINCENAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Plan Flexible 6 Meses */}
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-sky-800 shadow-xl relative flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  PLAN FLEXIBLE 6 MESES
                </h3>
                <p className="text-xs text-sky-400 font-semibold mt-1">
                  Pagos quincenales reducidos para tu presupuesto
                </p>
              </div>

              {/* Price Display */}
              <div className="bg-slate-950/90 p-4 rounded-2xl border border-sky-800">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-sky-300">$1,225</span>
                  <span className="text-xs font-bold text-slate-300 uppercase">/ quincenal</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Monto quincenal más bajo adaptado a tu economía personal.
                </p>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                La misma garantía, el mismo acompañamiento, el mismo certificado — con pagos quincenales más bajos para quienes necesitan ajustar el presupuesto sin sacrificar el resultado.
              </p>

              {/* Inclusions */}
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Acceso total 24/7 a la plataforma de estudio</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Contenido oficial alineado a programas SEP</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Asesoría académica personalizada</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Acompañamiento en trámites oficiales SEP</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-amber-300 font-bold">3 Bonos Exclusivos GRATIS ($5,750 valor)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400 font-bold">Garantía de Certificado Oficial SEP</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onOpenEnrollment('flexible')}
              className="w-full py-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-black text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>INSCRIBIRME POR $1,225 QUINCENAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Note on Plans */}
        <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs sm:text-sm text-slate-300">
            Ambos planes incluyen exactamente los mismos beneficios, la misma calidad de acompañamiento y la misma garantía de certificado oficial. La diferencia está únicamente en el ritmo y el monto quincenal.
          </p>
          <p className="text-sm sm:text-base font-extrabold text-amber-400">
            La pregunta no es si puedes pagar esto. La pregunta es cuánto te está costando cada quincena que no tienes tu certificado.
          </p>
        </div>

      </div>
    </section>
  );
};
