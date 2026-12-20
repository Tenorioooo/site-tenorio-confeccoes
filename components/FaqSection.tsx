'use client';

import React, { useState } from 'react';
import { Plus, MessageCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'Qual é a quantidade mínima de pedido?',
      answer:
        'Para a maioria dos produtos, o pedido mínimo é de apenas 1 unidade! Para combos ou pedidos com canecas, o mínimo é de 20 unidades. Consulte condições especiais pelo WhatsApp.',
    },
    {
      question: 'Posso enviar minha própria arte ou logotipo?',
      answer:
        'Sim! Aceitamos arquivos em JPG, PNG, PDF, SVG e WEBP. Nossa equipe técnica analisa a resolução da imagem para garantir a máxima fidelidade na impressão.',
    },
    {
      question: 'Vocês criam a arte caso eu não tenha?',
      answer:
        'Sim, possuímos equipe de design para auxiliar na montagem do layout e enviamos uma amostra virtual para aprovação antes de produzir.',
    },
    {
      question: 'Qual o prazo médio de produção?',
      answer:
        'O prazo de produção varia conforme o produto e a quantidade, após a aprovação da amostra virtual e confirmação do pedido.',
    },
    {
      question: 'Vocês realizam entregas para outras cidades e estados?',
      answer:
        'Sim! Entregamos em todo o Brasil via Correios, transportadoras parceiras e retirada local em Andradina - SP.',
    },
    {
      question: 'Posso solicitar produtos diferentes no mesmo orçamento?',
      answer:
        'Com certeza! Nosso sistema permite montar um orçamento unificado contendo camisetas, moletons, canecas e abadás em uma única solicitação.',
    },
    {
      question: 'Posso escolher estampas do catálogo da Tenório?',
      answer:
        'Sim! Disponibilizamos um catálogo exclusivo com estampas prontas identificadas por códigos (ex: EST-001) para facilitar seu pedido.',
    },
    {
      question: 'Quais são as formas de pagamento?',
      answer:
        'Trabalhamos exclusivamente com pagamento via PIX, com condições facilitadas de entrada para iniciar a produção e saldo até a entrega.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#FFC300] py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-[30px] shadow-[0_24px_60px_-20px_rgba(40,51,83,0.28)] p-6 sm:p-12 lg:p-14">
          <div className="text-center space-y-2 mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight">
              Perguntas Frequentes
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#64748B]">
              Esclareça rapidamente as principais dúvidas sobre pedidos, estampas e prazos.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#F4F5F7] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-[16px] text-[#0F172A] hover:text-[#283353] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#283353] text-white rotate-45'
                          : 'bg-white text-[#0F172A]'
                      }`}
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#475569] leading-relaxed font-medium">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[#64748B]">
              Ficou com alguma dúvida? Fale direto com nossa equipe!
            </p>
            <a
              href="https://wa.me/5518991795656?text=Ol%C3%A1%20Ten%C3%B3rio%20Confec%C3%A7%C3%B5es!%20Gostaria%20de%20tirar%20uma%20d%C3%BAvida%20e%20fazer%20um%20or%C3%A7amento!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-[16px] px-10 py-4 rounded-xl shadow-[0_12px_28px_-10px_rgba(37,211,102,0.75)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Fale Conosco</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
