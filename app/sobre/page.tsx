import React from 'react';
import Link from 'next/link';
import { Award, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Banner Header */}
        <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[32px] p-8 sm:p-14 lg:p-16">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
              INSTITUCIONAL
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F172A] tracking-tight leading-[1.1]">
              Feito para transformar ideias em{' '}
              <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
                produtos.
              </span>
            </h1>
            <p className="text-[#64748B] text-base sm:text-lg font-medium leading-relaxed">
              Na Tenório Confecções, unimos paixão por estamparia, rigor técnico e foco no atendimento humano para entregar produtos que destacam sua marca e celebram seus momentos.
            </p>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border-2 border-[#EEEEEE] rounded-[24px] p-7 space-y-4 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)]">
            <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-[#0F172A]">Nossa Missão</h3>
            <p className="text-sm text-[#64748B] font-medium leading-relaxed">
              Oferecer soluções completas de confecção e personalização com pontualidade, alto padrão de acabamento e preço justo.
            </p>
          </div>

          <div className="bg-white border-2 border-[#EEEEEE] rounded-[24px] p-7 space-y-4 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)]">
            <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-[#0F172A]">
              Compromisso com a Qualidade
            </h3>
            <p className="text-sm text-[#64748B] font-medium leading-relaxed">
              Utilizamos malhas penteadas 100% algodão, tecidos dry fit respiráveis e tintas de alta fixação que não desbotam.
            </p>
          </div>

          <div className="bg-white border-2 border-[#EEEEEE] rounded-[24px] p-7 space-y-4 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)]">
            <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-[#0F172A]">Atendimento Próximo</h3>
            <p className="text-sm text-[#64748B] font-medium leading-relaxed">
              Acompanhamos seu pedido desde a conferência do arquivo até a postagem ou entrega presencial.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#FFC300] rounded-[28px] p-8 sm:p-10 text-center space-y-4 max-w-2xl mx-auto shadow-[0_20px_50px_-24px_rgba(40,51,83,0.25)]">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            Pronto para começar seu projeto?
          </h3>
          <p className="text-sm font-semibold text-[#0F172A]/80">
            Monte seu orçamento online em poucos cliques e fale com nossos especialistas no WhatsApp.
          </p>
          <Link
            href="/orcamento"
            className="inline-flex items-center gap-2 bg-[#283353] hover:bg-[#1C253D] text-white font-extrabold px-7 py-3.5 rounded-xl shadow-md transition-all text-sm"
          >
            <Sparkles className="w-4 h-4 text-[#FFC300]" />
            <span>Montar Meu Orçamento</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
