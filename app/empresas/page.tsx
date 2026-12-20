import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  Building2,
  Receipt,
  FileCheck2,
  Truck,
  RotateCcw,
  PhoneCall,
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Uniformes Corporativos & B2B | Tenório Confecções',
  description:
    'Uniformes profissionais, camisas polo corporativas, moletons e brindes para empresas. Faturamento no boleto para CNPJ, emissão de NF-e e entrega para todo o Brasil. Solicite uma proposta!',
  keywords: [
    'uniformes corporativos',
    'uniformes para empresas',
    'camisa polo corporativa',
    'camisetas personalizadas cnpj',
    'uniformes profissionais',
    'uniformes andradina',
    'uniformes tres lagoas',
  ],
};

export default function CorporatePage() {
  const corporateProducts = [
    {
      title: 'Camisas Polo Corporativas',
      badge: 'Líder Corporativo',
      desc: 'Tecido Piquet clássico ou Dry Confort com personalização em DTF HD ou Silk Screen de alta definição no peito e manga. Modelagem refinada para gerência e equipe de vendas.',
      tags: ['Piquet 50/50', 'Algodão Nobre', 'Gola Estruturada'],
    },
    {
      title: 'Camisetas Operacionais & Fábrica',
      badge: 'Alta Resistência',
      desc: 'Malha 100% algodão penteado ou dry-fit respirável. Costuras reforçadas ombro a ombro para máxima durabilidade no dia a dia da operação.',
      tags: ['Anti-Pilling', 'Não Desbota', 'Costura Dupla'],
    },
    {
      title: 'Moletons & Corta-Vento',
      badge: 'Inverno Corporativo',
      desc: 'Moletons canguru e careca flanelados com estampa DTF HD de alta durabilidade e definição. Mantenha sua equipe aquecida e padronizada nos meses frios.',
      tags: ['Flanelado Pesado', 'DTF HD', 'Acabamento Ribana'],
    },
    {
      title: 'Kits para Feiras & Convenções',
      badge: 'Marketing & Eventos',
      desc: 'Camisetas promocionais, canecas térmicas, cordões de crachá e wind banners para destacar sua marca em congressos e eventos do setor.',
      tags: ['Entrega Rápida', 'Design Incluso', 'Kits Completos'],
    },
  ];

  const b2bAdvantages = [
    {
      icon: <Receipt className="w-6 h-6 text-[#283353]" />,
      title: 'Faturamento para CNPJ',
      desc: 'Pagamento facilitado no boleto bancário para empresas após breve análise cadastral.',
    },
    {
      icon: <FileCheck2 className="w-6 h-6 text-[#283353]" />,
      title: 'Emissão de Nota Fiscal (NF-e)',
      desc: 'Total conformidade contábil e fiscal com emissão de nota eletrônica em todas as operações.',
    },
    {
      icon: <RotateCcw className="w-6 h-6 text-[#283353]" />,
      title: 'Reposição Sem Pedido Mínimo',
      desc: 'Contratou um funcionário novo? Nós mantemos seus arquivos e artes guardados para produzir novas reposições no mesmo padrão exato.',
    },
    {
      icon: <Truck className="w-6 h-6 text-[#283353]" />,
      title: 'Envio para Múltiplas Filiais',
      desc: 'Sua empresa tem unidades em outras cidades? Despachamos os lotes etiquetados para cada endereço.',
    },
  ];

  const techniques = [
    {
      name: 'DTF Digital HD',
      indicated: 'Polos, Moletons e Camisetas',
      benefit:
        'Cores vivas sem limite de tons, alta elasticidade, altíssima durabilidade e toque suave.',
    },
    {
      name: 'Silk Screen (Serigrafia)',
      indicated: 'Grandes Lotes de Camisetas',
      benefit:
        'O melhor custo por unidade para pedidos acima de 30 peças com tintas nobres.',
    },
    {
      name: 'Sublimação Total',
      indicated: 'Uniformes Esportivos e Abadás',
      benefit:
        'Impressão direta na fibra do tecido sem relevo, 100% respirável e cores permanentes.',
    },
    {
      name: 'Transfer Térmico & Vinil',
      indicated: 'Numerações e Detalhes Especiais',
      benefit:
        'Aplicação precisa para identificação nominal, números e elementos gráficos exclusivos.',
    },
  ];

  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen space-y-16 sm:space-y-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Banner Hero */}
        <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[32px] p-8 sm:p-14 lg:p-16 text-center sm:text-left">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFC300] text-[#0F172A] text-xs font-extrabold uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>Uniformes Profissionais &amp; Vestuário B2B</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F172A] tracking-tight leading-[1.1]">
              Sua equipe vestindo a{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#283353]">credibilidade</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-1 w-full h-3 bg-[#FFC300] -z-0 rounded-sm"
                />
              </span>{' '}
              da sua marca.
            </h1>

            <p className="text-[#64748B] text-base sm:text-lg font-medium leading-relaxed">
              Uniformes corporativos, camisas polo personalizadas, moletons de inverno e brindes promocionais com alto rigor têxtil, pontualidade e condições comerciais diferenciadas para empresas de todos os portes.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
              <a
                href="https://wa.me/5518991795656?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20corporativo%20de%20uniformes%20para%20a%20minha%20empresa!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold px-8 py-4 rounded-xl shadow-[0_10px_25px_-10px_rgba(255,195,0,0.85)] text-sm sm:text-base transition-all hover:-translate-y-0.5 active:scale-95"
              >
                <Sparkles className="w-5 h-5" />
                <span>Solicitar Proposta B2B</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <Link
                href="/orcamento"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#283353] text-[#283353] hover:text-white font-bold px-7 py-4 rounded-xl border-2 border-[#283353] text-sm sm:text-base transition-all"
              >
                <span>Montar Orçamento Online</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Corporate Solutions Cards */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
              SOLUÇÕES CORPORATIVAS
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Linha Completa de Vestuário Profissional
            </h2>
            <p className="text-[#64748B] text-base font-medium">
              Desde a recepção até a linha de produção, padronize seu time com conforto e elegância.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {corporateProducts.map((p, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-[#EEEEEE] hover:border-[#283353]/30 rounded-[24px] p-6 flex flex-col justify-between transition-all shadow-[0_12px_32px_-20px_rgba(40,51,83,0.16)] space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[10px] font-extrabold text-[#0F172A] bg-[#FFC300] px-3 py-1 rounded-full uppercase">
                    {p.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0F172A]">{p.title}</h3>
                  <p className="text-xs text-[#64748B] font-medium leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] flex flex-wrap gap-1.5">
                  {p.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-semibold bg-[#F4F5F7] text-[#475569] px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* B2B Advantages Grid */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
              FACILIDADES PARA SUA EMPRESA
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Vantagens para Compras Corporativas
            </h2>
            <p className="text-[#64748B] text-base font-medium">
              Processo desburocratizado para compras recorrentes e grandes volumes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {b2bAdvantages.map((adv, idx) => (
              <div
                key={idx}
                className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[24px] p-6 space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 flex items-center justify-center">
                  {adv.icon}
                </div>
                <h3 className="text-base font-extrabold text-[#0F172A]">{adv.title}</h3>
                <p className="text-xs text-[#64748B] font-medium leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Customization Techniques Table */}
        <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[28px] p-8 sm:p-12 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h3 className="text-2xl font-extrabold text-[#0F172A]">
              Técnicas de Personalização com Tecnologia de Ponta
            </h3>
            <p className="text-sm text-[#64748B] font-medium">
              Escolha a melhor técnica para a identidade visual da sua marca:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {techniques.map((tec, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-[#E5E7EB] space-y-2"
              >
                <span className="text-sm font-extrabold text-[#283353] block">
                  {tec.name}
                </span>
                <span className="text-[11px] font-bold text-[#0F172A] block">
                  Indicado para: {tec.indicated}
                </span>
                <p className="text-xs text-[#64748B] leading-relaxed">{tec.benefit}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Contact CTA */}
        <div className="bg-[#FFC300] rounded-[28px] p-8 sm:p-12 text-[#0F172A] flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_-20px_rgba(40,51,83,0.25)]">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Precisa de um consultor para visitar sua empresa ou enviar amostras?
            </h3>
            <p className="text-sm font-semibold text-[#0F172A]/80 max-w-xl">
              Nossa equipe atende empresas de Andradina, Três Lagoas, Araçatuba e todo o Brasil com amostras de tecido e consultoria de modelagem.
            </p>
          </div>

          <a
            href="https://wa.me/5518991795656?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20consultor%20B2B%20da%20Ten%C3%B3rio%20Confec%C3%A7%C3%B5es!"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#283353] hover:bg-[#1C253D] text-white font-extrabold px-8 py-4 rounded-xl shadow-md transition-all hover:-translate-y-0.5 text-sm inline-flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-[#FFC300]" />
            <span>Falar com Consultor B2B</span>
          </a>
        </div>
      </div>
    </div>
  );
}
