import React from 'react';
import Link from 'next/link';
import { PartyPopper, Sparkles, ArrowRight, Flag, Shirt, Coffee } from 'lucide-react';

export default function EventsPage() {
  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Banner Header */}
        <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[32px] p-8 sm:p-14 lg:p-16 text-center sm:text-left">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFC300] text-[#0F172A] text-xs font-extrabold uppercase tracking-wider">
              <PartyPopper className="w-4 h-4" />
              <span>Festas, Blocos, Formandos &amp; Equipes</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F172A] tracking-tight leading-[1.1]">
              Seu evento merece uma{' '}
              <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
                identidade marcante.
              </span>
            </h1>

            <p className="text-[#64748B] text-base sm:text-lg font-medium leading-relaxed">
              Abadás com sublimação total, bandeiras promocionais, wind banners de entrada, canecas personalizadas e vestuário completo para tornar sua festa inesquecível.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/orcamento"
                className="inline-flex items-center justify-center gap-2.5 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold px-8 py-4 rounded-xl shadow-[0_10px_25px_-10px_rgba(255,195,0,0.85)] text-sm sm:text-base transition-all hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5" />
                <span>Montar Orçamento para Meu Evento</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/terceirao"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#283353] text-[#283353] hover:text-white font-bold px-7 py-4 rounded-xl border-2 border-[#283353] text-sm sm:text-base transition-all"
              >
                <span>Ver Página de Terceirão</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border-2 border-[#EEEEEE] rounded-[24px] p-6 space-y-3 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)]">
            <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center">
              <Shirt className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0F172A]">Abadás &amp; Camisetas</h3>
            <p className="text-xs text-[#64748B] font-medium leading-relaxed">
              Cores vivas e tecido respirável para blocos, carnaval e festas universitárias.
            </p>
          </div>

          <div className="bg-white border-2 border-[#EEEEEE] rounded-[24px] p-6 space-y-3 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)]">
            <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center">
              <Flag className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0F172A]">Wind Banner &amp; Bandeiras</h3>
            <p className="text-xs text-[#64748B] font-medium leading-relaxed">
              Sinalização de alta visibilidade para fachadas de shows e entradas de eventos.
            </p>
          </div>

          <div className="bg-white border-2 border-[#EEEEEE] rounded-[24px] p-6 space-y-3 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)]">
            <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0F172A]">Canecas &amp; Lembranças</h3>
            <p className="text-xs text-[#64748B] font-medium leading-relaxed">
              Canecas personalizadas para lembrança de convidados, turmas e patrocinadores.
            </p>
          </div>

          <div className="bg-white border-2 border-[#EEEEEE] rounded-[24px] p-6 space-y-3 shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)]">
            <div className="w-12 h-12 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0F172A]">Kits Terceirão &amp; Turmas</h3>
            <p className="text-xs text-[#64748B] font-medium leading-relaxed">
              Moletons e camisetas de formandos com nomes individuais e estampas da turma.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
