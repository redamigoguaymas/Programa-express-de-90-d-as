import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, MessageCircle } from 'lucide-react';

interface FaqSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenEnrollment }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: '¿Necesito conocimientos previos o llevar años sin estudiar importa?',
      a: 'No importa cuánto tiempo llevas fuera del aula. El programa está diseñado específicamente para adultos que regresan a estudiar después de años o décadas. El material es claro, progresivo y accesible, y los asesores están entrenados para trabajar con personas exactamente en tu situación. El único requisito es querer terminar.',
    },
    {
      q: '¿El certificado realmente tiene validez oficial? ¿Lo aceptan en universidades y empresas?',
      a: 'Sí, completamente. Al concluir el programa y los trámites correspondientes, obtienes un certificado con validez ante la Secretaría de Educación Pública (SEP). Este documento es reconocido legalmente en todo México — en universidades públicas y privadas, en empresas, en dependencias gubernamentales y en cualquier institución que solicite la preparatoria o secundaria concluida.',
    },
    {
      q: '¿Cuánto tiempo al día necesito dedicarle al programa?',
      a: 'El programa está diseñado para funcionar con entre 45 minutos y 2 horas diarias, dependiendo de tu ritmo. No necesitas bloques de tiempo enormes. Muchos de nuestros estudiantes avanzan en sus descansos del trabajo, por las noches o los fines de semana. Lo importante es la consistencia, no la cantidad de horas.',
    },
    {
      q: '¿Qué pasa si me atasco o no entiendo algo?',
      a: 'Eso es exactamente para lo que está el equipo de asesores. Puedes plantear tus dudas a través de la plataforma y recibirás respuesta de un asesor que te guiará paso a paso. Nadie se queda trabado solo en el Programa Express — ese es precisamente el diferenciador con los sistemas abiertos tradicionales.',
    },
    {
      q: '¿Puedo inscribirme si ya tengo secundaria y solo me falta la preparatoria, o viceversa?',
      a: 'Sí. El programa cubre ambos niveles y puedes inscribirte en el que corresponda a tu situación. Durante el proceso de registro, determinarás exactamente cuál es tu punto de partida y el programa se ajustará a eso.',
    },
    {
      q: '¿Qué incluyen los trámites? ¿Tengo que ir a alguna oficina?',
      a: 'El proceso de certificación tiene componentes que involucran instancias oficiales, pero el equipo de IVIP te guía en cada uno de ellos. Recibirás instrucciones detalladas sobre qué documentos necesitas, qué pasos seguir y cómo completar cada trámite de la manera más sencilla posible.',
    },
    {
      q: '¿Puedo cambiar de plan después de inscribirme?',
      a: 'Para cualquier ajuste en tu plan de pagos o modalidad, puedes comunicarte directamente con el equipo de IVIP. Nuestro objetivo es que nada te impida llegar al final, incluyendo situaciones económicas inesperadas. Siempre habrá alguien dispuesto a hablar contigo y encontrar la mejor solución.',
    },
  ];

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  const openWhatsApp = () => {
    window.open('https://wa.link/n4ix2g', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="faq" className="bg-slate-50 text-slate-900 py-16 lg:py-24 border-b border-slate-200 font-montserrat relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 text-sky-900 border border-sky-200 text-xs font-black uppercase tracking-widest">
            <HelpCircle className="w-4 h-4 text-sky-700" />
            Preguntas Frecuentes Resueltas
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Resuelve todas tus dudas en un solo lugar
          </h2>
          <p className="text-base text-slate-600 font-medium">
            Transparencia total para que tomes la mejor decisión con absoluta tranquilidad.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm ${
                  isOpen ? 'border-sky-500 ring-2 ring-sky-500/10 shadow-md' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-full bg-slate-100 text-slate-700 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-sky-600 text-white' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/80">
                    <p className="pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-sky-200 text-center space-y-4 shadow-md">
          <p className="text-sm font-bold text-slate-900">
            ¿Tienes alguna otra duda específica antes de inscribirte?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Consultar por WhatsApp con un Asesor</span>
            </button>
            <button
              onClick={() => onOpenEnrollment('express')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
            >
              <span>Ir a Planes de Inscripción</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
