import React, { useState } from 'react';
import { Award, CheckCircle2, ShieldCheck, Laptop, UserCheck, BookOpen, Clock, Sparkles } from 'lucide-react';

const gonzaloImg = 'https://res.cloudinary.com/szpff8gk/image/upload/v1786569262/imagen_gonzalo_lanpage.png';

interface SolutionSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onOpenEnrollment }) => {
  const [activeLevel, setActiveLevel] = useState<'prepa' | 'secundaria'>('prepa');

  return (
    <section className="bg-slate-950 text-white py-16 lg:py-24 border-b border-sky-900/40 font-montserrat relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[500px] bg-sky-900/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Solution Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-extrabold uppercase tracking-widest shadow-lg">
            <Sparkles className="w-4 h-4 text-amber-400" />
            La Solución Definitiva — Instituto Virtual Internacional del Pacífico
          </span>
          
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
            Presentamos el Programa Express 90 Días <span className="text-amber-400">"Todo Incluido"</span> del Instituto Virtual Internacional del Pacífico
          </h2>

          <p className="text-base sm:text-xl font-bold text-sky-300 leading-relaxed pt-2">
            El único programa de certificación de secundaria y preparatoria diseñado específicamente para adultos con vida real — que te lleva de cero a certificado en 90 días, 100% en línea, con validez oficial ante la SEP.
          </p>
        </div>

        {/* Level Selector Interactive Toggle (Prepa vs Secundaria) */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-sky-800/80 inline-flex items-center gap-2 shadow-xl">
            <button
              onClick={() => setActiveLevel('prepa')}
              className={`px-6 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeLevel === 'prepa'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🎓 Certificado de Preparatoria
            </button>
            <button
              onClick={() => setActiveLevel('secundaria')}
              className={`px-6 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeLevel === 'secundaria'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📜 Certificado de Secundaria
            </button>
          </div>
        </div>

        {/* "NO ES vs SÍ ES" Comparison Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-900/90 p-6 rounded-2xl border border-rose-900/50 space-y-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-rose-950 text-rose-400 flex items-center justify-center font-black text-sm">
              ✕
            </div>
            <h3 className="text-base font-bold text-rose-300">
              No es un sistema abierto
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              No te abandonamos con un libro de texto aburrido a descifrarlo por tu cuenta sin nadie a quien preguntarle.
            </p>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-2xl border border-rose-900/50 space-y-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-rose-950 text-rose-400 flex items-center justify-center font-black text-sm">
              ✕
            </div>
            <h3 className="text-base font-bold text-rose-300">
              No es un curso grabado pasivo
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              No tienes que ver videos interminables sin guía. Es una ruta estructurada paso a paso orientada para que termines y realices tu/trámite oficial.
            </p>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-2xl border border-rose-900/50 space-y-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-rose-950 text-rose-400 flex items-center justify-center font-black text-sm">
              ✕
            </div>
            <h3 className="text-base font-bold text-rose-300">
              No es una promesa vaga
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              No decimos "algún día tendrás tu certificado". Te damos un plan exacto de 90 días con fecha de inicio y de término.
            </p>
          </div>
        </div>

        {/* Core Value Statement Box */}
        <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 rounded-3xl p-8 sm:p-12 border border-sky-500/40 shadow-2xl mb-12 text-center space-y-6">
          <p className="text-base sm:text-lg font-bold text-slate-200 max-w-4xl mx-auto leading-relaxed">
            Es un programa estructurado, acompañado y diseñado con una sola obsesión: <span className="text-amber-400 font-black underline decoration-amber-500/50">que tú termines, que obtengas tu certificado</span>, y que lo hagas en el menor tiempo posible sin comprometer la validez oficial del documento.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-4 text-left">
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1">
              <span className="text-amber-400 font-extrabold text-sm block">Sin importar el tiempo fuera</span>
              <span className="text-xs text-slate-300">Si llevas 5, 15 o 30 años sin estudiar, el programa parte desde cero.</span>
            </div>
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1">
              <span className="text-amber-400 font-extrabold text-sm block">Sin importar tu horario</span>
              <span className="text-xs text-slate-300">Plataforma 24/7 para estudiar de noche, temprano o fines de semana.</span>
            </div>
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1">
              <span className="text-amber-400 font-extrabold text-sm block">Adaptado a ti</span>
              <span className="text-xs text-slate-300">El programa se adapta a tu vida real, no al revés.</span>
            </div>
          </div>
        </div>

        {/* Academic Director Highlight */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-10 border border-sky-800/80 grid md:grid-cols-12 gap-8 items-center shadow-2xl">
          <div className="md:col-span-4 text-center">
            <div className="relative inline-block mx-auto">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-amber-400 to-sky-500 opacity-40 blur-md" />
              <img
                src={gonzaloImg}
                alt="Gonzalo Valdez Valdez - Director Académico IVIP"
                className="relative w-48 h-56 sm:w-56 sm:h-64 object-cover rounded-2xl border-2 border-sky-400 shadow-xl mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm font-black text-white mt-3">Gonzalo Valdez Valdez</p>
            <p className="text-xs text-sky-400 font-semibold">Director Académico del Instituto Virtual Internacional del Pacífico</p>
          </div>

          <div className="md:col-span-8 space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed">
            <p className="font-medium">
              "El Director Académico Gonzalo Valdez Valdez y su equipo han guiado a cientos de adultos exactamente en tu situación. Personas que dudaban, que habían fallado antes, que pensaban que 'ya era muy tarde'."
            </p>
            <p className="font-bold text-amber-300 bg-slate-950 p-4 rounded-xl border border-amber-500/30">
              "Y todos llegaron al mismo lugar: con su certificado oficial en la mano y con una puerta que antes estaba cerrada, completamente abierta."
            </p>
            <p className="text-xl font-black text-white pt-2">
              Ahora es tu turno.
            </p>
            <button
              onClick={() => onOpenEnrollment('express')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
            >
              Inscribirme con Acompañamiento Directo
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
