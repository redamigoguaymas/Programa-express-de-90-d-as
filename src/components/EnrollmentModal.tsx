import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, ArrowRight, Sparkles, MessageCircle, CreditCard, Building2, Store } from 'lucide-react';
import { IvipLogo } from './IvipLogo';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlan?: 'express' | 'flexible';
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({
  isOpen,
  onClose,
  defaultPlan = 'express',
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'express' | 'flexible'>(defaultPlan);
  const [selectedLevel, setSelectedLevel] = useState<'prepa' | 'secundaria'>('prepa');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'spei' | 'oxxo'>('card');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    state: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open('https://www.ivip-edu.online/register', '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.link/n4ix2g', '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto font-montserrat">
      <div className="relative w-full max-w-2xl bg-slate-900 rounded-3xl border border-sky-800 shadow-2xl overflow-hidden my-8 text-white">
        
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 p-6 border-b border-sky-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IvipLogo variant="compact" size="sm" />
            <div>
              <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                Inscripción Oficial — Instituto Virtual Internacional del Pacífico
              </p>
              <h3 className="text-base font-black text-white">
                Programa Express 90 Días
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Step 1: Select Level */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider">
                1. Selecciona tu Nivel Académico
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedLevel('prepa')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                    selectedLevel === 'prepa'
                      ? 'bg-sky-600/30 border-sky-400 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="block font-black text-amber-400">🎓 Preparatoria</span>
                  <span className="text-[10px] text-slate-300">Bachillerato oficial SEP</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLevel('secundaria')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                    selectedLevel === 'secundaria'
                      ? 'bg-sky-600/30 border-sky-400 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="block font-black text-amber-400">📜 Secundaria</span>
                  <span className="text-[10px] text-slate-300">Secundaria oficial SEP</span>
                </button>
              </div>
            </div>

            {/* Step 2: Select Plan */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider">
                2. Selecciona tu Plan de Pago
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('express')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer relative ${
                    selectedPlan === 'express'
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="absolute -top-2 right-2 bg-amber-500 text-slate-950 text-[9px] font-black px-2 py-0.2 rounded-full uppercase">
                    Popular
                  </span>
                  <span className="block font-black text-amber-300">Plan Express 90 Días</span>
                  <span className="text-sm font-black text-white">$1,860 <span className="text-[10px] font-normal text-slate-300">quincenal</span></span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan('flexible')}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                    selectedPlan === 'flexible'
                      ? 'bg-sky-600/30 border-sky-400 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="block font-black text-sky-300">Plan Flexible 6 Meses</span>
                  <span className="text-sm font-black text-white">$1,225 <span className="text-[10px] font-normal text-slate-300">quincenal</span></span>
                </button>
              </div>
            </div>

            {/* Step 3: Contact Details */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider">
                3. Tus Datos para el Expediente Académico
              </label>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Juan Pérez López"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 mb-1">WhatsApp / Teléfono *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. 55 1234 5678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 mb-1">Estado de Residencia</label>
                  <input
                    type="text"
                    placeholder="Ej. CDMX, Jalisco, NL..."
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 4: Payment Options */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider">
                4. Método de Pago Preferido
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-sky-600/30 border-sky-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-amber-400" />
                  <span>Tarjeta</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('spei')}
                  className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 cursor-pointer ${
                    paymentMethod === 'spei'
                      ? 'bg-sky-600/30 border-sky-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-sky-400" />
                  <span>SPEI / Transf.</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('oxxo')}
                  className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 cursor-pointer ${
                    paymentMethod === 'oxxo'
                      ? 'bg-sky-600/30 border-sky-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <Store className="w-4 h-4 text-emerald-400" />
                  <span>OXXO / Efectivo</span>
                </button>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>COMPLETAR REGISTRO Y ACTIVAR LUGAR</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 mt-2">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>Inscripción segura | Acceso inmediato a la plataforma</span>
              </div>
            </div>

          </form>
        ) : (
          /* Confirmation Success Box */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-white">
                ¡Pre-Registro Recibido con Éxito!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Hola <strong className="text-amber-400">{formData.name}</strong>. Tu lugar para la cohorte del Programa Express 90 Días del Instituto Virtual Internacional del Pacífico está pre-reservado.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-sky-800 text-left text-xs space-y-2 max-w-md mx-auto">
              <p className="flex justify-between">
                <span className="text-slate-400">Programa:</span>
                <span className="font-bold text-white">{selectedLevel === 'prepa' ? 'Preparatoria SEP' : 'Secundaria SEP'}</span>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-400">Plan:</span>
                <span className="font-bold text-amber-400">{selectedPlan === 'express' ? '$1,860 quincenal' : '$1,225 quincenal'}</span>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-400">WhatsApp:</span>
                <span className="font-bold text-white">{formData.phone}</span>
              </p>
            </div>

            <p className="text-xs text-sky-300 font-semibold">
              Haz clic abajo para abrir WhatsApp y recibir tus accesos a la plataforma y cuenta de pago.
            </p>

            <button
              onClick={handleWhatsAppRedirect}
              className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>ACTIVAR MI CUENTA POR WHATSAPP AHORA</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
