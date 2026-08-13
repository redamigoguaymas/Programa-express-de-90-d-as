import React from 'react';
import { Gift, BookOpen, Compass, ShieldCheck, Check, Sparkles } from 'lucide-react';

interface BonusesSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const BonusesSection: React.FC<BonusesSectionProps> = ({ onOpenEnrollment }) => {
  const bonuses = [
    {
      num: 'BONO 1',
      value: '$1,200 MXN',
      title: 'Kit de Inicio Express',
      desc: 'Una guía práctica que te explica exactamente cómo organizar tu tiempo de estudio, cómo funciona la plataforma y cómo sacarle el máximo provecho desde el primer día. Elimina la curva de aprendizaje y te pone en marcha desde el minuto uno.',
      icon: BookOpen,
      tag: 'INCLUIDO HOY GRATIS',
    },
    {
      num: 'BONO 2',
      value: '$1,800 MXN',
      title: 'Guía Paso a Paso de Trámites Oficiales',
      desc: 'El proceso de certificación tiene pasos burocráticos que pueden confundir a cualquiera. Esta guía detallada te dice exactamente qué hacer, en qué orden, con qué documentos y ante qué instancias — para que los trámites no te detengan ni un solo día.',
      icon: ShieldCheck,
      tag: 'INCLUIDO HOY GRATIS',
    },
    {
      num: 'BONO 3',
      value: '$2,500 MXN',
      title: 'Sesión de Orientación Educativa y Laboral',
      desc: 'Una vez que tienes tu certificado, ¿qué sigue? En esta sesión con un asesor de IVIP exploramos contigo las opciones de universidad, programas de becas y rutas de crecimiento profesional disponibles para tu perfil. Tu certificado es el comienzo, no el final.',
      icon: Compass,
      tag: 'INCLUIDO HOY GRATIS',
    },
  ];

  return (
    <section className="bg-slate-50 text-slate-900 py-16 lg:py-24 border-b border-slate-200 font-montserrat relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black uppercase tracking-widest">
            <Gift className="w-4 h-4 text-amber-600" />
            Valor Agregado Exclusivo
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Lo que recibes además del programa principal
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            3 Bonos de regalo valorados en más de $5,750 MXN incluidos hoy sin ningún costo adicional.
          </p>
        </div>

        {/* Bonus Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {bonuses.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.num}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-xl relative flex flex-col justify-between group hover:-translate-y-1 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                      {b.num}
                    </span>
                    <span className="text-xs font-extrabold text-slate-400 line-through">
                      Valor {b.value}
                    </span>
                  </div>

                  <div className="p-3 bg-amber-50 rounded-2xl w-fit text-amber-700 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-black text-slate-900 leading-snug">
                    {b.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {b.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    {b.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer Note */}
        <div className="bg-sky-50 rounded-2xl p-6 border border-sky-200 text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-sky-900 italic">
            *Estos bonos están incluidos en el Programa Express sin costo adicional y están diseñados para asegurarse de que no haya obstáculos en tu camino al certificado.*
          </p>
          <button
            onClick={() => onOpenEnrollment('express')}
            className="mt-2 px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md"
          >
            Asegurar Mis 3 Bonos e Inscribirme
          </button>
        </div>

      </div>
    </section>
  );
};
