import React from 'react';
import { DollarSign, GraduationCap, Trophy, Home, ShieldCheck, Zap, Users, Heart, ArrowUpRight } from 'lucide-react';

interface BenefitsSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onOpenEnrollment }) => {
  const benefits = [
    {
      num: '01',
      icon: DollarSign,
      title: 'Accedes a empleos mejor pagados desde el primer día',
      description:
        'La mayoría de los puestos que pagan el doble o el triple de lo que ganas ahora tienen un único filtro de entrada: la preparatoria concluida. Con tu certificado en la mano, ese filtro desaparece y comienzas a competir en una categoría completamente diferente.',
      badge: 'Mayor Ingreso',
      color: 'emerald',
    },
    {
      num: '02',
      icon: GraduationCap,
      title: 'Puedes inscribirte a la universidad cuando quieras',
      description:
        'Sea pública o privada, en línea o presencial, nacional o internacional — la puerta de la educación superior te espera. Muchos de nuestros egresados se inscribieron a la licenciatura semanas después de obtener su certificado.',
      badge: 'Futuro Profesional',
      color: 'sky',
    },
    {
      num: '03',
      icon: Trophy,
      title: 'Recuperas tu confianza de una forma que nadie más puede darte',
      description:
        'Terminar algo que dejaste pendiente transforma algo dentro de ti. No es solo un papel. Es la prueba de que eres capaz de comprometerte, de seguir adelante y de llegar a la meta. Eso se traduce en cómo te presentas, cómo negocias y cómo te ves a ti mismo.',
      badge: 'Orgullo Personal',
      color: 'amber',
    },
    {
      num: '04',
      icon: Home,
      title: 'Lo haces desde casa, sin interrumpir tu vida',
      description:
        'Sin dejar de trabajar. Sin faltar a tus responsabilidades familiares. Estudias a la hora que puedes — madrugada, descanso del trabajo, fin de semana — y el programa avanza contigo.',
      badge: 'Flexibilidad Total',
      color: 'indigo',
    },
    {
      num: '05',
      icon: ShieldCheck,
      title: 'Obtienes un documento con validez legal en todo México',
      description:
        'No es un diploma decorativo ni un reconocimiento interno. Es un certificado oficial con validez ante la Secretaría de Educación Pública, reconocido en universidades, empresas públicas y privadas, organismos gubernamentales y cualquier institución que lo solicite.',
      badge: 'Validez SEP 100%',
      color: 'teal',
    },
    {
      num: '06',
      icon: Zap,
      title: 'Reduces el tiempo de espera de años a solo 90 días',
      description:
        'Los sistemas tradicionales pueden tomarte de 1 a 3 años. El Programa Express está diseñado para llevarte a la meta en un trimestre. Cada semana cuenta, cada módulo te acerca, y al final del tercer mes estás en una posición radicalmente diferente.',
      badge: 'Modo Express',
      color: 'rose',
    },
    {
      num: '07',
      icon: Users,
      title: 'Tienes acompañamiento real, no estás solo',
      description:
        'El equipo de IVIP te guía en cada paso del proceso académico y de los trámites. No hay preguntas "tontas". No hay momentos en que te quedas colgado sin saber qué sigue. Siempre hay alguien para ayudarte a avanzar.',
      badge: 'Asesoría Humana',
      color: 'blue',
    },
    {
      num: '08',
      icon: Heart,
      title: 'Le demuestras a tu familia que sí se puede',
      description:
        'Para tus hijos, para tu pareja, para tus padres — completar tu educación a cualquier edad manda un mensaje poderoso: que nunca es demasiado tarde para crecer y que los límites están para superarlos.',
      badge: 'Ejemplo Familiar',
      color: 'violet',
    },
  ];

  return (
    <section id="beneficios" className="bg-slate-50 text-slate-900 py-16 lg:py-24 border-b border-slate-200 font-montserrat relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-sky-800 bg-sky-100 px-4 py-1.5 rounded-full border border-sky-200">
            Impacto Real & Transformación
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Lo que este certificado realmente cambia en tu vida
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            No es solo completar la preparatoria o secundaria. Es transformar tu alcance profesional, familiar y personal en solo 90 días.
          </p>
        </div>

        {/* 8 Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.num}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-sky-900 bg-sky-100 px-2.5 py-1 rounded-full border border-sky-200">
                      {b.badge}
                    </span>
                    <span className="text-2xl font-black text-slate-300 group-hover:text-sky-600 transition-colors">
                      {b.num}
                    </span>
                  </div>

                  <div className="p-3 bg-sky-50 rounded-xl w-fit text-sky-800 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {b.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {b.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner under benefits */}
        <div className="mt-14 bg-gradient-to-r from-sky-900 via-slate-900 to-sky-900 rounded-3xl p-8 text-white text-center sm:flex sm:items-center sm:justify-between gap-6 shadow-xl border border-sky-800">
          <div className="text-left space-y-1 mb-4 sm:mb-0">
            <p className="text-lg font-black text-amber-400">¿Listo para desbloquear estos 8 beneficios?</p>
            <p className="text-xs text-slate-300 font-medium">Inicia hoy mismo y obtén tu certificado oficial en 90 días con acompañamiento garantizado.</p>
          </div>
          <button
            onClick={() => onOpenEnrollment('express')}
            className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-all whitespace-nowrap cursor-pointer shrink-0"
          >
            Inscribirme Ahora
          </button>
        </div>

      </div>
    </section>
  );
};
