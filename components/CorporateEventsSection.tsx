'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PartyPopper, Check, ArrowRight, Sparkles } from 'lucide-react';

const DEFAULT_EVENTS_IMAGE =
  'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&auto=format&fit=crop&q=80';

export function CorporateEventsSection() {
  const [eventsImage, setEventsImage] = useState(DEFAULT_EVENTS_IMAGE);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.img_home_eventos) setEventsImage(data.img_home_eventos);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-white text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#F4F5F7] border border-[#E5E7EB] rounded-[32px] p-6 sm:p-10 lg:p-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFC300] text-[#0F172A] text-xs font-extrabold uppercase tracking-wider">
              <PartyPopper className="w-4 h-4" />
              <span>Festas, Blocos &amp; Festivais</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
              Seu evento merece uma identidade marcante.
            </h2>

            <p className="text-[#64748B] text-base leading-relaxed font-medium">
              Proporcione uma experiência inesquecível aos participantes do seu evento. Produzimos abadás, kits de formandos, bandeiras, tirantes e sinalização de alta visibilidade.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#334155] font-semibold">
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#FFC300] text-[#0F172A] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span>Abadás com Sublimação Total</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#FFC300] text-[#0F172A] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span>Bandeiras &amp; Wind Banners</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#FFC300] text-[#0F172A] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span>Kits para Formaturas &amp; Terceirão</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#FFC300] text-[#0F172A] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span>Uniformes para Equipes &amp; Staff</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/eventos"
                className="inline-flex items-center gap-2.5 bg-[#283353] hover:bg-[#1C253D] text-white font-bold text-sm sm:text-[15px] px-7 py-4 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-[#FFC300]" />
                <span>Montar Orçamento para Meu Evento</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-video sm:aspect-[4/3] rounded-[24px] overflow-hidden border border-[#E5E7EB] shadow-[0_20px_50px_-24px_rgba(40,51,83,0.28)] bg-white">
            <Image
              src={eventsImage}
              alt="Produtos para Eventos Tenório Confecções"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
