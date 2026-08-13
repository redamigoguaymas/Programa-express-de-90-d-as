import React, { useState } from 'react';
import { Quote, Star, CheckCircle2, ShieldCheck, UserCheck, MapPin } from 'lucide-react';

interface TestimonialsSectionProps {
  onOpenEnrollment: (plan?: 'express' | 'flexible') => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenEnrollment }) => {
  const [filter, setFilter] = useState<'all' | 'prepa' | 'secundaria'>('all');

  const testimonials = [
    {
      id: 1,
      name: 'Roberto M.',
      age: '34 años',
      city: 'Ciudad de México',
      type: 'prepa',
      cert: 'Certificado de Preparatoria',
      days: 'Obtenido en 88 días',
      quote:
        'Llevo 11 años trabajando en construcción y nunca pude terminar la prepa. Mis hijos ya estaban más grandes y sentía que era ahora o nunca. Con IVIP lo hice en tres meses estudiando los fines de semana. Cuando llegó el certificado no lo podía creer. Ahora ya estoy viendo las opciones para entrar a ingeniería.',
      result: 'Ingresando a Ingeniería',
    },
    {
      id: 2,
      name: 'Marisol G.',
      age: '29 años',
      city: 'Guadalajara',
      type: 'prepa',
      cert: 'Certificado de Preparatoria',
      days: 'Obtenido en 91 días',
      quote:
        'Intenté el sistema abierto dos veces y las dos veces lo dejé porque me perdía sola. Aquí fue diferente. Siempre había alguien que me contestaba, que me decía qué seguía, que me recordaba que sí podía. Hoy tengo mi certificado SEP y ya me inscribí en la universidad en línea. Es un sueño que pensé que ya no era para mí.',
      result: 'Inscrita en Universidad En Línea',
    },
    {
      id: 3,
      name: 'Carmen L.',
      age: '38 años',
      city: 'Monterrey',
      type: 'secundaria',
      cert: 'Certificado de Secundaria',
      days: 'Obtenido en 85 días',
      quote:
        'Soy mamá soltera de dos niños. No tenía tiempo para nada. Pero IVIP me demostró que con 45 minutos al día, antes de que ellos despertaran, podía avanzar. Fue difícil, no lo voy a negar, pero el equipo me apoyó siempre. Mi certificado está enmarcado en la sala. Mis hijos lo ven todos los días.',
      result: 'Mamá Ejemplo Familiar',
    },
    {
      id: 4,
      name: 'Héctor V.',
      age: '41 años',
      city: 'Puebla',
      type: 'prepa',
      cert: 'Certificado de Preparatoria',
      days: 'Obtenido en 79 días',
      quote:
        'Mi empresa me ofreció un ascenso pero necesitaba la prepa. Me dieron 4 meses. Entré al programa de IVIP y lo logré con tiempo de sobra. Ahora gano un 40% más que antes. La inversión se pagó sola en el primer mes del nuevo puesto.',
      result: '+40% Incremento Salarial',
    },
    {
      id: 5,
      name: 'Arturo R.',
      age: '45 años',
      city: 'Tijuana',
      type: 'secundaria',
      cert: 'Certificado de Secundaria',
      days: 'Obtenido en 93 días',
      quote:
        'Tenía vergüenza de decirle a mi familia que no tenía la secundaria. Lo cargué solo muchos años. Cuando me inscribí en IVIP fue como quitarme un peso de encima. Y cuando llegó el certificado, lo primero que hice fue llamarle a mi mamá. Los dos lloramos. Vale cada peso.',
      result: 'Certificado Oficial Logrado',
    },
  ];

  const filtered = filter === 'all' ? testimonials : testimonials.filter((t) => t.type === filter);

  return (
    <section id="testimonios" className="bg-slate-900 text-white py-16 lg:py-24 border-b border-sky-900/40 font-montserrat relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 px-4 py-1.5 rounded-full border border-emerald-800">
            Casos de Éxito Verificados SEP
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Lo que dicen quienes ya lo lograron
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-medium">
            Personas reales, con empleos y familias reales, que hoy tienen su certificado oficial en la mano.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-950 p-1.5 rounded-2xl border border-sky-800/60 inline-flex items-center gap-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                filter === 'all' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Todos los Testimonios
            </button>
            <button
              onClick={() => setFilter('prepa')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                filter === 'prepa' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Preparatoria
            </button>
            <button
              onClick={() => setFilter('secundaria')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                filter === 'secundaria' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Secundaria
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-slate-950/90 rounded-3xl p-6 sm:p-8 border border-sky-800/60 hover:border-sky-500/60 transition-all shadow-xl flex flex-col justify-between space-y-6 relative group"
            >
              <div className="space-y-4">
                {/* Header Rating & Days Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/90 px-2.5 py-1 rounded-full border border-emerald-800">
                    {item.days}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-sky-600 opacity-60" />

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic font-normal">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-white">
                    {item.name} <span className="text-xs font-normal text-slate-400">({item.age})</span>
                  </h3>
                  <p className="text-[11px] text-sky-400 font-medium flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-sky-400" />
                    {item.city}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 block">
                    {item.result}
                  </span>
                  <span className="text-[9px] text-slate-400 mt-1 block">
                    {item.cert}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onOpenEnrollment('express')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-2xl transition-all cursor-pointer"
          >
            <span>Escribir Tu Propia Historia de Éxito — Inscribirme</span>
          </button>
        </div>

      </div>
    </section>
  );
};
