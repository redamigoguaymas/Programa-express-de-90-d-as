import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { StorySection } from './components/StorySection';
import { SolutionSection } from './components/SolutionSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TransformationSection } from './components/TransformationSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BonusesSection } from './components/BonusesSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { PricingSection } from './components/PricingSection';
import { UrgencySection } from './components/UrgencySection';
import { FaqSection } from './components/FaqSection';
import { CreatorSection } from './components/CreatorSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { EnrollmentModal } from './components/EnrollmentModal';
import { StickyMobileCta } from './components/StickyMobileCta';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'express' | 'flexible'>('express');

  const handleOpenEnrollment = (_plan: 'express' | 'flexible' = 'express') => {
    window.open('https://www.ivip-edu.online/register', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-montserrat selection:bg-amber-500 selection:text-slate-950">
      {/* Sticky Header with Timer & Quick Links */}
      <Header onOpenEnrollment={handleOpenEnrollment} />

      {/* Main Conversion Sections Flow */}
      <main className="pb-16 lg:pb-0">
        {/* 1. Above the fold (Dark) */}
        <HeroSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 2. El Problema (Light) */}
        <ProblemSection />

        {/* 3. Historia y Conexión Emocional (Subtle Ocean Dark) */}
        <StorySection onOpenEnrollment={handleOpenEnrollment} />

        {/* 4. La Solución IVIP (Dark Navy) */}
        <SolutionSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 5. Beneficios Clave (Light) */}
        <BenefitsSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 6. Qué Incluye El Programa (Dark Navy) */}
        <FeaturesSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 7. Cómo Funciona en 4 Pasos (Ice Light) */}
        <HowItWorksSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 8. Transformación Antes / Después (Dark) */}
        <TransformationSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 9. Testimonios Verificados (Slate/Navy) */}
        <TestimonialsSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 10. Bonos Exclusivos (Light) */}
        <BonusesSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 11. Garantía Sin Riesgo (Emerald Accent Dark) */}
        <GuaranteeSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 12. Precios e Inversión Quincenal (Dark) */}
        <PricingSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 13. Urgencia y Escasez (Ocean Gradient) */}
        <UrgencySection onOpenEnrollment={handleOpenEnrollment} />

        {/* 14. Preguntas Frecuentes Accordion (Light) */}
        <FaqSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 15. Sobre el Creador Gonzalo Valdez Valdez (Dark Navy) */}
        <CreatorSection onOpenEnrollment={handleOpenEnrollment} />

        {/* 16. Llamado a la Acción Final (High-Conversion Dark Accent) */}
        <FinalCtaSection onOpenEnrollment={handleOpenEnrollment} />
      </main>

      {/* Institutional Footer */}
      <Footer />

      {/* Interactive Registration / Checkout Modal */}
      <EnrollmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultPlan={selectedPlan}
      />

      {/* Sticky Bottom Bar for Mobile Conversions */}
      <StickyMobileCta onOpenEnrollment={handleOpenEnrollment} />
    </div>
  );
}
