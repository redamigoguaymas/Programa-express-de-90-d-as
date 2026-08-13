import React from 'react';
import { Award, CheckCircle2, Heart, ArrowRight } from 'lucide-react';

const gonzaloImg = 'https://res.cloudinary.com/szpff8gk/image/upload/v1786569262/imagen_gonzalo_lanpage.png';

interface CreatorSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const CreatorSection: React.FC<CreatorSectionProps> = ({ onOpenEnrollment }) => {
  return (
    <section className="bg-slate-950 text-white py-16 lg:py-24 border-b border-sky-900/40 font-montserrat relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950 px-4 py-1.5 rounded-full border border-sky-800">
            Liderazgo Académico e Institucional
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Gonzalo Valdez Valdez — Director Académico de Instituto Virtual Internacional del Pacífico
          </h2>
        </div>

        {/* Creator Profile Grid */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-12 border border-sky-800/80 shadow-2xl grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Photo Column (4 cols) */}
          <div className="lg:col-span-4 text-center">
            <div className="relative inline-block mx-auto">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-amber-400 via-sky-500 to-amber-500 opacity-50 blur-md" />
              <img
                src={gonzaloImg}
                alt="Gonzalo Valdez Valdez - Director Académico de Instituto Virtual Internacional del Pacífico"
                className="relative w-56 h-72 sm:w-64 sm:h-80 object-cover rounded-2xl border-2 border-sky-400 shadow-2xl mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="mt-4 space-y-1">
              <p className="text-lg font-black text-white">Gonzalo Valdez Valdez</p>
              <p className="text-xs font-bold text-sky-400">Director Académico | Instituto Virtual Internacional del Pacífico</p>
              <span className="inline-block text-[10px] font-bold text-emerald-400 bg-emerald-950 px-3 py-0.5 rounded-full border border-emerald-800 mt-2">
                Compromiso de Titulación 100%
              </span>
            </div>
          </div>

          {/* Text Bio Column (8 cols) */}
          <div className="lg:col-span-8 space-y-5 text-slate-300 text-xs sm:text-sm leading-relaxed">
            <p className="text-sm sm:text-base text-slate-200 font-medium">
              Gonzalo Valdez Valdez ha dedicado su carrera profesional a resolver uno de los problemas educativos más silenciosos de México: el de los adultos que, por circunstancias de la vida, quedaron fuera del sistema escolar y nunca encontraron una ruta viable de regreso.
            </p>

            <p>
              Como Director Académico del Instituto Virtual Internacional del Pacífico, Gonzalo construyó desde cero un modelo educativo que pone al adulto trabajador en el centro — no como un caso especial que hay que tolerar dentro de un sistema diseñado para jóvenes, sino como el estudiante principal alrededor del cual se diseña todo el programa.
            </p>

            <p>
              Su enfoque es directo, práctico y orientado a resultados. No cree en programas que prometen mucho y entregan poco. No cree en acompañar a las personas hasta la mitad del camino y dejarlas solas en los trámites. Y no cree que la validez oficial y la flexibilidad sean objetivos incompatibles.
            </p>

            <p>
              Bajo su dirección, el Instituto Virtual Internacional del Pacífico ha acompañado a cientos de adultos a obtener su certificado oficial — personas de todas las edades, ocupaciones y niveles de preparación previa. Madres de familia, trabajadores de construcción, empleados de comercio, emprendedores, personas de 20 años y personas de 50.
            </p>

            <div className="p-4 bg-slate-950 rounded-2xl border border-sky-800/80 space-y-2">
              <p className="font-bold text-amber-400 text-sm sm:text-base italic">
                "Gonzalo sabe que cuando un adulto decide terminar su educación, no está tomando una decisión pequeña. Está tomando una de las decisiones más valientes de su vida."
              </p>
              <p className="text-xs text-slate-300">
                Y el Programa Express 90 Días "Todo Incluido" es la herramienta que él y su equipo han construido para asegurarse de que esa valentía se convierta en resultados reales.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenEnrollment('express')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
              >
                <span>Comenzar Mi Programa Con la Guía de Gonzalo y Su Equipo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
