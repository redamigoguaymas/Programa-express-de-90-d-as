import React from 'react';
import { UserCheck, ShieldAlert, HeartHandshake, Compass, ArrowRight } from 'lucide-react';

interface StorySectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ onOpenEnrollment }) => {
  return (
    <section className="bg-slate-900 text-slate-100 py-16 lg:py-24 border-b border-sky-900/50 font-montserrat relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Story Intro Card */}
        <div className="bg-gradient-to-b from-slate-900 via-sky-950/60 to-slate-900 rounded-3xl p-6 sm:p-12 border border-sky-800/60 shadow-2xl space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block text-amber-400 text-xs font-bold uppercase tracking-widest bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/30">
              Conexión & Realidad
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Permíteme hablarte de alguien que conocemos bien.
            </h2>
          </div>

          {/* Profile Description */}
          <div className="grid md:grid-cols-2 gap-8 items-center pt-2">
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Tiene más de 25 años. Trabaja desde los 17. Ha sacado adelante a su familia con esfuerzo y determinación que la mayoría de los universitarios jamás conocerán.
              </p>
              <p className="font-semibold text-white bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                Es responsable, puntual, capaz. Sus jefes lo saben. Sus clientes lo saben. Él también lo sabe.
              </p>
              <p className="text-amber-300 font-bold">
                Pero hay una sola cosa que lo detiene.
              </p>
              <p>
                Cada vez que aparece una oportunidad — un ascenso, una beca, un programa universitario — tiene que dar un paso atrás. No porque no pueda. <strong className="text-white">Sino porque le falta un certificado.</strong>
              </p>
            </div>

            {/* Previous Failure Reality Box */}
            <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-sky-900/80 space-y-4 shadow-inner">
              <div className="flex items-center gap-3 text-rose-400 font-bold text-sm">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <span>Intentó terminar antes...</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Se inscribió en un sistema abierto hace años. Pero entre los turnos de trabajo, los trámites interminables y la falta de acompañamiento, lo dejó.
              </p>

              <div className="p-3 bg-rose-950/40 rounded-xl border border-rose-800/40 text-rose-200 text-xs font-bold">
                No por flojo. Por imposible.
              </div>

              <div className="pt-2 text-center border-t border-slate-800">
                <p className="text-sm font-extrabold text-amber-400">
                  ¿Te suena familiar?
                </p>
              </div>
            </div>
          </div>

          {/* The Turning Point */}
          <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 p-6 sm:p-8 rounded-2xl border border-sky-500/40 text-center space-y-4">
            <h3 className="text-lg sm:text-2xl font-black text-white">
              Si es así, quiero que sepas algo importante:
            </h3>
            <p className="text-base sm:text-xl font-extrabold text-amber-400">
              No fue tu culpa entonces, y no tienes que seguir pagando ese precio ahora.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mx-auto leading-relaxed">
              El Instituto IVIP nació precisamente para personas como tú. Para los que el sistema tradicional abandonó. Para los que nunca tuvieron la oportunidad de un "segundo intento" bien estructurado, acompañado y diseñado para funcionar con tu vida real — no contra ella.
            </p>
          </div>

          {/* Callout */}
          <div className="text-center pt-2">
            <p className="text-sm sm:text-base font-bold text-sky-300 mb-6">
              Y el Programa Express 90 Días "Todo Incluido" es la forma más directa, más humana y más eficiente que hemos creado para llevarte desde donde estás hoy hasta tener tu certificado oficial en las manos.
            </p>
            <button
              onClick={() => onOpenEnrollment('express')}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all cursor-pointer"
            >
              <span>CONOCER EL PROGRAMA Y COMENZAR</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
