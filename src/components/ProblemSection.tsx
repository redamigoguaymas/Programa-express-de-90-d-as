import React from 'react';
import { Briefcase, GraduationCap, HeartHandshake, AlertCircle, Sparkles, HelpCircle } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="bg-white text-slate-900 py-16 lg:py-24 border-b border-slate-200 font-montserrat relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Label */}
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 text-[10px] font-extrabold uppercase tracking-widest border border-amber-500/30">
            <HeartHandshake className="w-3.5 h-3.5 text-amber-600" />
            Entendemos tu historia
          </span>
        </div>

        {/* Section Header */}
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 text-center leading-tight tracking-tight mb-8">
          Hay una historia que muy poca gente se atreve a contar en voz alta.
        </h2>

        {/* Emotional Paragraph Highlight */}
        <div className="bg-slate-50 rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200 mb-12 space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed">
          <p className="font-normal text-slate-700">
            La de la persona que, por una razón u otra — <span className="font-bold text-slate-900">falta de dinero, la necesidad de trabajar, problemas familiares</span>, o simplemente las circunstancias de la vida — tuvo que dejar la escuela antes de terminar.
          </p>
          
          <div className="accent-border bg-white p-4 pl-5 rounded-r-xl border border-slate-200 border-l-4 border-l-amber-500">
            <p className="font-semibold text-slate-800 italic text-base">
              "Y desde entonces carga con algo que no se ve, pero que se siente todos los días."
            </p>
          </div>

          {/* Emotional Touchpoints Grid */}
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <div className="accent-border p-4 bg-white rounded-r-xl border border-slate-200 border-l-4 border-l-amber-500">
              <div className="flex items-center gap-2 mb-1">
                <Briefcase className="w-4 h-4 text-amber-600" />
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900">En el trabajo</h3>
              </div>
              <p className="text-xs text-slate-600 leading-normal">
                Ves una oferta que te encaja perfectamente... hasta que llegas al requisito de "preparatoria concluida".
              </p>
            </div>

            <div className="accent-border p-4 bg-white rounded-r-xl border border-slate-200 border-l-4 border-l-amber-500">
              <div className="flex items-center gap-2 mb-1">
                <GraduationCap className="w-4 h-4 text-amber-600" />
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900">En la universidad</h3>
              </div>
              <p className="text-xs text-slate-600 leading-normal">
                Quieres inscribirte para seguir creciendo y te piden el certificado que no tienes.
              </p>
            </div>

            <div className="accent-border p-4 bg-white rounded-r-xl border border-slate-200 border-l-4 border-l-amber-500">
              <div className="flex items-center gap-2 mb-1">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900">En la familia</h3>
              </div>
              <p className="text-xs text-slate-600 leading-normal">
                Esa reunión donde alguien, sin mala intención, pregunta: <em>"¿y tú hasta dónde estudiaste?"</em>
              </p>
            </div>

            <div className="accent-border p-4 bg-white rounded-r-xl border border-slate-200 border-l-4 border-l-amber-500">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900">En la intimidad</h3>
              </div>
              <p className="text-xs text-slate-600 leading-normal">
                Cuando a solas te preguntas hasta dónde podrías llegar si tan solo tuvieras ese papel.
              </p>
            </div>
          </div>
        </div>

        {/* The Epiphany Box */}
        <div className="hero-gradient text-white rounded-2xl p-8 sm:p-12 shadow-2xl border border-slate-800 text-center relative overflow-hidden">
          <h3 className="text-xl sm:text-3xl font-extrabold text-amber-400 mb-4 tracking-tight">
            No es falta de inteligencia. Nunca lo fue.
          </h3>
          
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light max-w-3xl mx-auto mb-6">
            Es que el sistema escolar tradicional fue diseñado para un solo tipo de vida: la del joven sin responsabilidades, con tiempo ilimitado.
            <br /><br />
            <strong className="text-white font-semibold">
              Pero tú tienes una vida real. Tienes trabajo, tienes familia, tienes compromisos. Y el sistema nunca pensó en ti.
            </strong>
          </p>

          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-xs uppercase tracking-widest shadow-md">
            <Sparkles className="w-4 h-4 text-slate-950" />
            Hasta ahora. Lo que estás a punto de leer cambia esa ecuación.
          </div>
        </div>
      </div>
    </section>
  );
};
