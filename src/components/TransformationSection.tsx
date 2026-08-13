import React from 'react';
import { XCircle, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';

interface TransformationSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const TransformationSection: React.FC<TransformationSectionProps> = ({ onOpenEnrollment }) => {
  const beforePoints = [
    'Ves ofertas de trabajo que te interesan y te descalificas solo antes de aplicar.',
    'Sientes que tienes un límite invisible que no puedes cruzar en tu crecimiento.',
    'Evitas conversaciones sobre estudios o formación en reuniones sociales o laborales.',
    'Pospones el sueño de la universidad porque "primero necesitas el certificado".',
    'Sientes que llevas un peso del pasado que no termina de resolverse.',
  ];

  const afterPoints = [
    'Aplicas con confianza a trabajos que antes ni considerabas y compites de igual a igual.',
    'Entregas tu certificado SEP oficial en el trabajo o en la universidad sin ningún nerviosismo.',
    'Comienzas a planear el siguiente paso — una carrera, una especialidad, un ascenso.',
    'Miras a tus hijos y sabes que les estás mostrando que superarse siempre es posible.',
    'Llevas contigo algo que nadie te puede quitar: la certeza de que terminaste lo que empezaste.',
  ];

  return (
    <section className="bg-slate-950 text-white py-16 lg:py-24 border-b border-sky-900/40 font-montserrat relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 px-4 py-1 rounded-full border border-amber-500/30">
            La Transformación Real
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Tu vida antes y después del Programa Express
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-medium">
            Observa el cambio radical entre seguir postergándolo y tomar la decisión hoy.
          </p>
        </div>

        {/* Side by Side Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch mb-12">
          
          {/* Before Card */}
          <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-rose-900/40 shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-rose-900/40 pb-4">
                <span className="text-rose-400 font-black text-xl tracking-wider uppercase flex items-center gap-2">
                  <XCircle className="w-6 h-6" />
                  ANTES (Sin Certificado)
                </span>
                <span className="text-[10px] bg-rose-950 text-rose-300 font-bold px-2.5 py-1 rounded-full border border-rose-800">
                  Estancamiento
                </span>
              </div>

              <ul className="space-y-4">
                {beforePoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800 text-xs text-rose-300 font-semibold text-center italic">
              "Llevando un límite invisible todos los días..."
            </div>
          </div>

          {/* After Card */}
          <div className="bg-gradient-to-b from-sky-950/80 via-slate-900 to-sky-950/90 rounded-3xl p-6 sm:p-8 border border-emerald-500/50 shadow-2xl space-y-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between border-b border-emerald-500/30 pb-4">
                <span className="text-emerald-400 font-black text-xl tracking-wider uppercase flex items-center gap-2">
                  <CheckCircle className="w-6 h-6" />
                  DESPUÉS (Con IVIP Express)
                </span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-2.5 py-1 rounded-full border border-emerald-800">
                  Libertad y Crecimiento
                </span>
              </div>

              <ul className="space-y-4">
                {afterPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-white font-medium leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-emerald-500/30 text-xs text-emerald-300 font-extrabold text-center">
              "Certificado SEP en tus manos en 90 Días"
            </div>
          </div>

        </div>

        {/* Conclusion Banner */}
        <div className="bg-gradient-to-r from-amber-500/20 via-sky-900/40 to-amber-500/20 rounded-3xl p-8 border border-amber-500/40 text-center space-y-4 shadow-2xl">
          <p className="text-xl sm:text-3xl font-black text-amber-300 tracking-tight">
            No es solo un certificado. Es el comienzo de la siguiente versión de ti.
          </p>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            Da el paso hoy mismo y comienza tu proceso de 90 días con acompañamiento garantizado.
          </p>
          <button
            onClick={() => onOpenEnrollment('express')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-2xl transition-all cursor-pointer"
          >
            <span>ACTIVAR MI CAMBIO AHORA</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
