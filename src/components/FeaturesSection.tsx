import React from 'react';
import { Laptop, BookCheck, UserCheck, FileText, FastForward, LineChart, ShieldCheck, CheckCircle2, QrCode } from 'lucide-react';

const sepCertImg = 'https://res.cloudinary.com/szpff8gk/image/upload/v1787880687/CERTI.png';

interface FeaturesSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onOpenEnrollment }) => {
  const features = [
    {
      icon: Laptop,
      title: 'Plataforma de estudio 100% en línea, disponible 24/7',
      desc: 'Accede desde tu celular, tablet o computadora en cualquier momento. El contenido está diseñado para ser claro, directo y digerible incluso si llevas años sin estudiar.',
      highlight: 'Acceso Multi-dispositivo',
    },
    {
      icon: BookCheck,
      title: 'Contenido curricular oficial alineado con los planes de la SEP',
      desc: 'Todo el material académico corresponde a los programas reconocidos oficialmente. Estudias exactamente lo que necesitas para obtener tu certificado — nada más, nada menos.',
      highlight: 'Plan Oficial SEP',
    },
    {
      icon: UserCheck,
      title: 'Asesoría académica personalizada',
      desc: 'No estudias solo. Tienes acceso a asesores que responden tus dudas, te dan seguimiento y te mantienen en el camino correcto hacia la meta.',
      highlight: 'Asesores Humanos Directos',
    },
    {
      icon: FileText,
      title: 'Acompañamiento en trámites oficiales',
      desc: 'El proceso burocrático es el que más frustra a la gente. Nosotros te guiamos paso a paso en cada trámite necesario para que tu certificado sea emitido con validez SEP.',
      highlight: 'Gestión Burocrática Cero Estrés',
    },
    {
      icon: FastForward,
      title: 'Módulos estructurados con ritmo express',
      desc: 'El programa está organizado en bloques progresivos que avanzan con eficiencia. Sabemos que tu tiempo es valioso, por eso cada módulo te da el máximo avance con el mínimo de tiempo invertido.',
      highlight: 'Ritmo Optimizado 90 Días',
    },
    {
      icon: LineChart,
      title: 'Seguimiento de progreso personalizado',
      desc: 'Sabrás exactamente en qué punto estás, cuánto te falta y qué necesitas hacer para llegar a tiempo. No hay incertidumbre ni ambigüedad en tu proceso.',
      highlight: 'Panel de Control de Avance',
    },
    {
      icon: ShieldCheck,
      title: 'Certificado con validez oficial ante la SEP',
      desc: 'Al completar satisfactoriamente el programa y los trámites correspondientes, recibes tu certificado oficial — el mismo que pide cualquier universidad o empresa en México.',
      highlight: 'Validez Legal 100% Nacional',
    },
  ];

  return (
    <section className="bg-slate-950 text-white py-16 lg:py-24 border-b border-sky-900/40 font-montserrat relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950 px-4 py-1.5 rounded-full border border-sky-800">
            Todo Incluido — Sin Costos Ocultos
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            ¿Qué incluye exactamente el Programa Express 90 Días "Todo Incluido"?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-medium">
            Cada elemento ha sido cuidadosamente diseñado para eliminar los obstáculos que te hicieron abandonar en el pasado.
          </p>
        </div>

        {/* Grid + Certificate Visual */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Features Cards Grid (8 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/90 p-5 sm:p-6 rounded-2xl border border-sky-900/60 hover:border-sky-500/60 transition-all shadow-lg flex items-start gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-sky-950 text-sky-400 group-hover:bg-sky-600 group-hover:text-white transition-colors shrink-0 mt-1">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {f.highlight}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">
                      {f.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Certificate Spec Column (5 cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-slate-900 rounded-3xl border border-amber-500/40 p-6 shadow-2xl space-y-6">
              <div className="text-center space-y-2">
                <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                  Documento Final Oficial
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  Tu Certificado Oficial SEP
                </h3>
                <p className="text-xs text-slate-300">
                  Emitido con todos los sellos, firmas digitales y QR de verificación de la Secretaría de Educación Pública.
                </p>
              </div>

              {/* Certificate Image Mockup */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-xl group bg-slate-950/90 flex flex-col">
                <div className="w-full flex items-center justify-center p-3 bg-slate-950/60">
                  <img
                    src={sepCertImg}
                    alt="Vista previa del Certificado Oficial SEP emitido por IVIP"
                    className="w-full max-h-80 object-contain hover:scale-105 transition-transform duration-500 rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3 bg-slate-950/90 border-t border-sky-900/60 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-sky-400 shrink-0" />
                    <div>
                      <p className="font-bold text-white text-[11px]">Código QR Oficial SEP</p>
                      <p className="text-[9px] text-slate-400">Verificable en portal SEP nacional</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-1 rounded border border-emerald-800 shrink-0">
                    Validez Legal
                  </span>
                </div>
              </div>

              {/* Validity Bullets */}
              <div className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Aceptado en todas las Universidades de México</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Válido para Ascensos Laborales y Empresas Públicas/Privadas</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sin caducidad — Válido de por vida</span>
                </div>
              </div>

              <button
                onClick={() => onOpenEnrollment('express')}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-xl transition-all cursor-pointer"
              >
                Inscribirme al Programa "Todo Incluido"
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
