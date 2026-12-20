import React from 'react';
import {
  Shirt,
  Image as ImageIcon,
  ShoppingCart,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Escolha seu produto',
      description:
        'Navegue pelo catálogo e escolha entre camisetas, moletons, canecas, abadás, bandeiras e uniformes.',
      icon: Shirt,
    },
    {
      number: '02',
      title: 'Estampa ou Arte Própria',
      description:
        'Selecione um dos nossos modelos exclusivos ou envie a sua própria arte ou logomarca.',
      icon: ImageIcon,
    },
    {
      number: '03',
      title: 'Monte seu orçamento',
      description:
        'Informe as quantidades, divisão de tamanhos (P ao GG), locais de impressão e prazos desejados.',
      icon: ShoppingCart,
    },
    {
      number: '04',
      title: 'Atendimento no WhatsApp',
      description:
        'Sua solicitação é gerada com um código único e encaminhada direto para nossa equipe.',
      icon: MessageSquare,
    },
  ];

  return (
    <section
      id="como-funciona"
      className="py-16 sm:py-24 bg-[#F4F5F7] text-[#0F172A] relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
            PASSO A PASSO SIMPLES
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Como Funciona Nosso{' '}
            <span className="underline decoration-[#FFC300] decoration-[5px] underline-offset-4">
              Atendimento
            </span>
          </h2>
          <p className="text-[#64748B] text-base font-medium">
            Desenvolvemos um processo rápido e prático para transformar sua ideia em produto final de alta qualidade.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const IconComp = step.icon;

            return (
              <div
                key={step.number}
                className="bg-white border border-[#E5E7EB] hover:border-[#283353]/30 rounded-[24px] p-6 relative group transition-all duration-300 shadow-[0_12px_32px_-20px_rgba(40,51,83,0.18)] hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#283353] text-[#FFC300] flex items-center justify-center shadow-sm">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="font-extrabold text-3xl text-[#E2E8F0] group-hover:text-[#FFC300] transition-colors">
                    {step.number}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-extrabold text-lg text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#64748B] font-medium leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#F1F5F9] flex items-center gap-2 text-xs font-bold text-[#283353]">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <span>Etapa {idx + 1} de 4</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Callout Banner */}
        <div className="mt-12 text-center bg-white border border-[#E5E7EB] rounded-2xl p-6 max-w-2xl mx-auto shadow-xs">
          <p className="text-base sm:text-lg font-extrabold text-[#283353]">
            &ldquo;Você escolhe. A gente personaliza. Nossa equipe cuida do resto.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
