import React from 'react';
import { ShieldCheck, CheckCircle2, Award, Users, ArrowRight, Sparkles, Clock, BookOpen } from 'lucide-react';
import heroStudentImg from '../assets/images/ivip_hero_student_1786510006598.jpg';

interface HeroSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnrollment }) => {
  return (
    <section className="relative hero-gradient text-slate-100 overflow-hidden pt-8 pb-16 lg:py-20 border-b border-slate-800 font-montserrat">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Institutional Badge */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500 text-slate-900 text-[10px] font-extrabold uppercase tracking-widest rounded-full shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-slate-900" />
            Programa Express 90 Días
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-slate-300 text-[10px] font-extrabold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            Certificación Oficial SEP | Instituto Virtual Internacional del Pacífico
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Main Headline & Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
              ¿Cuántos años llevas diciéndote que{' '}
              <span className="text-white underline decoration-amber-500 decoration-4">
                "algún día"
              </span>{' '}
              terminarás tu preparatoria?
            </h1>

            {/* Subheadline Text */}
            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              <strong className="text-white font-semibold underline decoration-amber-500 decoration-2">Ese día es hoy.</strong> Sin salir de casa, sin horarios imposibles y con validez oficial ante la SEP. Tu certificado en 3 meses.
            </p>

            {/* Quick Benefits Accent Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2 text-left max-w-xl mx-auto lg:mx-0">
              <div className="accent-border bg-slate-900/90 border border-slate-800 p-3.5 pl-4 rounded-r-lg">
                <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500 mb-1">Validez Legal SEP</h3>
                <p className="text-xs text-slate-300 leading-snug">Documento oficial reconocido por universidades y empresas en México.</p>
              </div>
              <div className="accent-border bg-slate-900/90 border border-slate-800 p-3.5 pl-4 rounded-r-lg">
                <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500 mb-1">100% En Línea</h3>
                <p className="text-xs text-slate-300 leading-snug">Plataforma 24/7 para estudiar a tu propio ritmo desde cualquier lugar.</p>
              </div>
              <div className="accent-border bg-slate-900/90 border border-slate-800 p-3.5 pl-4 rounded-r-lg">
                <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500 mb-1">Sin Exámenes Sorpresa</h3>
                <p className="text-xs text-slate-300 leading-snug">Contenido alineado a planes SEP enfocado en tu éxito.</p>
              </div>
              <div className="accent-border bg-slate-900/90 border border-slate-800 p-3.5 pl-4 rounded-r-lg">
                <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500 mb-1">Acompañamiento Real</h3>
                <p className="text-xs text-slate-300 leading-snug">Asesores expertos que te guían paso a paso en cada trámite.</p>
              </div>
            </div>

            {/* Primary CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onOpenEnrollment('express')}
                className="w-full sm:w-auto px-8 py-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>QUIERO MI CERTIFICADO HOY</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#como-funciona"
                className="w-full sm:w-auto px-6 py-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs uppercase tracking-widest border border-slate-700 transition-all text-center"
              >
                Ver Cómo Funciona
              </a>
            </div>

            {/* Trust Micro-copy */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Documento 100% Legal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>Resultados en 90 Días</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-amber-400" />
                <span>+500 Graduados</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Column (Right Column) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Card */}
              <div className="relative bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
                {/* Image */}
                <div className="relative h-72 sm:h-80 overflow-hidden">
                  <img
                    src={heroStudentImg}
                    alt="Estudiante del Programa Express de IVIP estudiando en línea"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Floating Proof Tag Top Left */}
                  <div className="absolute top-4 left-4 bg-slate-950/90 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-500/50 flex items-center gap-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[10px] font-extrabold text-emerald-300 uppercase tracking-widest">
                      Lugares Disponibles
                    </span>
                  </div>

                  {/* Floating SEP Seal Badge Bottom Right */}
                  <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-amber-500/40 shadow-xl flex items-center gap-3">
                    <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">
                        Validez Nacional
                      </p>
                      <p className="text-xs font-black text-amber-300">
                        Certificado SEP Oficial
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Specs */}
                <div className="p-6 bg-slate-900 space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300 border-b border-slate-800 pb-3">
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-sky-400" />
                      Modalidad: 100% En Línea (24/7)
                    </span>
                    <span className="text-amber-400 font-bold">90 Días Express</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Progreso de egresados:</span>
                      <span className="text-emerald-400 font-bold">100% Cumplido</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 w-full" />
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenEnrollment('express')}
                    className="w-full py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-widest transition-colors cursor-pointer shadow-md"
                  >
                    Ver Cohorte e Inscribirme
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
