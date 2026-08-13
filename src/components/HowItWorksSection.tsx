import React from 'react';
import { UserPlus, BookOpen, Headphones, Award, ArrowRight, Check } from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenEnrollment }) => {
  const steps = [
    {
      num: '1',
      title: 'Te inscribes hoy',
      desc: 'Eliges tu plan de pago, completas tu registro en minutos y obtienes acceso inmediato a la plataforma. Sin filas, sin trámites presenciales, sin esperas. En menos de 24 horas ya estás adentro.',
      badge: 'En menos de 24 hrs',
      icon: UserPlus,
    },
    {
      num: '2',
      title: 'Comienzas a estudiar a tu ritmo',
      desc: 'Accedes a los módulos de tu nivel (secundaria o preparatoria), estudias en los momentos que tienes disponibles y avanzas a tu propio ritmo — con la estructura del programa guiándote para que llegues a tiempo.',
      badge: 'A tu propio horario',
      icon: BookOpen,
    },
    {
      num: '3',
      title: 'Te acompañamos en cada etapa',
      desc: 'Cuando tienes dudas, preguntas. Cuando necesitas orientación en trámites, te la damos. Nuestro equipo está contigo durante todo el proceso para que nada te detenga.',
      badge: 'Soporte continuo',
      icon: Headphones,
    },
    {
      num: '4',
      title: 'Obtienes tu certificado oficial',
      desc: 'Concluyes tus estudios, completas los trámites con nuestra guía y recibes tu certificado con validez SEP. Un documento real, oficial y reconocido en todo México.',
      badge: 'Resultado Final SEP',
      icon: Award,
    },
  ];

  return (
    <section id="como-funciona" className="bg-slate-100 text-slate-900 py-16 lg:py-24 border-b border-slate-200 font-montserrat relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-sky-900 bg-sky-200/80 px-4 py-1.5 rounded-full border border-sky-300">
            Ruta Clara & Sin Complicaciones
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Tu camino al certificado en 4 pasos simples
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            Un proceso estructurado para llevarte de cero a graduado en 90 días.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg relative flex flex-col justify-between group hover:border-sky-500 transition-all duration-300"
              >
                {/* Step Number Circle */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="px-3.5 py-1.5 rounded-xl bg-sky-900 text-amber-400 font-black text-xs sm:text-sm tracking-wide shadow-md whitespace-nowrap flex items-center justify-center">
                      Paso {step.num}
                    </div>
                    <span className="text-[10px] font-bold text-sky-800 bg-sky-100 px-2.5 py-1 rounded-full border border-sky-200">
                      {step.badge}
                    </span>
                  </div>

                  <div className="p-3 bg-sky-50 rounded-xl w-fit text-sky-800 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Sin trámites presenciales</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Conclusion Banner */}
        <div className="mt-12 text-center bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md max-w-3xl mx-auto space-y-4">
          <p className="text-xl sm:text-2xl font-black text-slate-900">
            Así de directo. Así de posible.
          </p>
          <p className="text-sm text-slate-600">
            No necesitas esperar meses para ver tu primer avance. Inicia hoy y mantén el control total de tu tiempo.
          </p>
          <button
            onClick={() => onOpenEnrollment('express')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
          >
            <span>Dar el Paso 1 — Registrarme Ahora</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
