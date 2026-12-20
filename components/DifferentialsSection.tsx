import React from 'react';
import {
  Palette,
  Award,
  Headset,
  Calendar,
  UploadCloud,
  Calculator,
} from 'lucide-react';

export function DifferentialsSection() {
  const differentials = [
    {
      title: 'Personalização Total',
      description:
        'Produtos confeccionados estritamente de acordo com sua cor, estampa, tamanhos e modelo desejado.',
      icon: Palette,
    },
    {
      title: 'Qualidade Premium',
      description:
        'Tecidos de alto padrão, costura reforçada e técnicas de impressão (Silk Screen, Sublimação, DTF HD) duráveis.',
      icon: Award,
    },
    {
      title: 'Atendimento Personalizado',
      description:
        'Nossa equipe acompanha você desde a escolha do tecido e ajuste da arte até a entrega final.',
      icon: Headset,
    },
    {
      title: 'Estrutura para Grandes Eventos',
      description:
        'Capacidade de produção escalável para demandas de festas, turmas, blocos e grandes corporações.',
      icon: Calendar,
    },
    {
      title: 'Envio de Arte Própria',
      description:
        'Você pode enviar seu próprio arquivo de vetor ou imagem e nós avaliamos e preparamos a estampa.',
      icon: UploadCloud,
    },
    {
      title: 'Orçamento Transparente',
      description:
        'Cálculo de valores por faixas de quantidade, minimizando custos e entregando o melhor custo-benefício.',
      icon: Calculator,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#F4F5F7] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
            DIFERENCIAIS EXCLUSIVOS
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Por que escolher a Tenório?
          </h2>
          <p className="text-[#64748B] text-base font-medium">
            Combinamos experiência técnica em confecção com suporte atencioso para entregar produtos impecáveis.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((item, idx) => {
            const IconComp = item.icon;

            return (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] hover:border-[#283353]/30 rounded-[24px] p-6 sm:p-7 transition-all duration-300 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)] hover:-translate-y-1 group space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#FFC300]/20 border border-[#FFC300]/40 text-[#283353] flex items-center justify-center group-hover:bg-[#FFC300] transition-colors">
                  <IconComp className="w-6 h-6 stroke-[2.2]" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-extrabold text-lg text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748B] font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
