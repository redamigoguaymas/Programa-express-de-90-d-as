import React from 'react';
import { IvipLogo } from './IvipLogo';
import { ShieldCheck, Phone, Mail, MapPin, Lock, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-sky-900/50 font-montserrat text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* Logo & Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <IvipLogo variant="compact" size="lg" />
            <p className="text-slate-300 leading-relaxed font-medium">
              <strong>Instituto Virtual Internacional del Pacífico (IVIP)</strong>
              <br />
              Educación Sin Fronteras, Futuro Sin Límites.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Programa de Certificación Express 90 Días para Secundaria y Preparatoria con Validez Oficial ante la Secretaría de Educación Pública (SEP).
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-bold bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/60 w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>Acreditación e Incorporación SEP Oficial</span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Secciones</h4>
            <ul className="space-y-2">
              <li><a href="#beneficios" className="hover:text-amber-400 transition-colors">Beneficios del Certificado</a></li>
              <li><a href="#como-funciona" className="hover:text-amber-400 transition-colors">Cómo Funciona (4 Pasos)</a></li>
              <li><a href="#testimonios" className="hover:text-amber-400 transition-colors">Casos de Éxito y Testimonios</a></li>
              <li><a href="#planes" className="hover:text-amber-400 transition-colors">Planes y Precios Quincenales</a></li>
              <li><a href="#faq" className="hover:text-amber-400 transition-colors">Preguntas Frecuentes</a></li>
            </ul>
          </div>

          {/* Contact & Leadership (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Dirección Académica</h4>
            <p className="text-slate-300 font-bold">Gonzalo Valdez Valdez</p>
            <p className="text-slate-400">Director Académico General</p>
            <div className="space-y-2 pt-2 text-slate-300">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="mailto:ivipguaymas@gmail.com" className="hover:text-white transition-colors">
                  ivipguaymas@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+526221014799" className="hover:text-white transition-colors">
                  Atención a Estudiantes: +52 (622) 101 47 99
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>México — Cobertura Nacional 100% En Línea</span>
              </p>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-6 border-t border-slate-900 text-[11px] text-slate-300 space-y-2 text-center md:text-left">
          <p>
            <strong>Aviso Legal y Validez Oficial:</strong> Todos los certificados emitidos al concluir los programas del Instituto IVIP cuentan con validez oficial ante la Secretaría de Educación Pública (SEP), con efectos legales en toda la República Mexicana para estudios de nivel superior (Licenciatura/Ingeniería) y trámites laborales públicos y privados.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-slate-400">
            <p>© {new Date().getFullYear()} Instituto Virtual Internacional del Pacífico (IVIP). Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-300 transition-colors">Aviso de Privacidad</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Términos y Condiciones</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Políticas de Certificación</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
