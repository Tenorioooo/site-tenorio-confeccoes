'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ArrowRight,
  Award,
  Users,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const DEFAULT_HERO_IMAGES = [
  'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1000&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000&auto=format&fit=crop&q=80',
];

export function Hero() {
  const [heroImages, setHeroImages] = useState<string[]>(DEFAULT_HERO_IMAGES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [intervalMs, setIntervalMs] = useState(4500);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          let list: string[] = [];
          if (data.hero_images) {
            try {
              const parsed = JSON.parse(data.hero_images);
              if (Array.isArray(parsed) && parsed.length > 0) {
                list = parsed.filter(Boolean);
              }
            } catch (e) {}
          }
          if (list.length === 0 && data.img_hero_main) {
            list = [data.img_hero_main];
          }
          if (list.length > 0) {
            setHeroImages(list);
          }
          if (data.hero_interval) {
            const num = parseInt(data.hero_interval, 10);
            if (!isNaN(num) && num >= 2000) {
              setIntervalMs(num);
            }
          }
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (heroImages.length <= 1 || isHovered) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, intervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [heroImages.length, intervalMs, isHovered, currentIndex]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="relative bg-white pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.24em] text-[#283353]">
              CONFECÇÃO SOB MEDIDA • TODO O BRASIL
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
              Personalizamos suas ideias. Produzimos seus{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#283353]">momentos.</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-1 sm:bottom-1.5 w-full h-3 sm:h-3.5 bg-[#FFC300] -z-0 rounded-sm"
                />
              </span>
            </h1>

            <p className="text-base sm:text-[17px] font-medium text-[#64748B] leading-[1.65] max-w-xl mx-auto lg:mx-0">
              Camisetas, moletons, canecas, abadás, bandeiras, wind banners e uniformes
              personalizados para empresas, eventos, turmas e ocasiões especiais.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/orcamento"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-bold text-[16px] px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_10px_25px_-10px_rgba(255,195,0,0.85)] hover:-translate-y-0.5 group"
              >
                <Sparkles className="w-4 h-4" />
                <span>Montar Orçamento</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/produtos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#283353] text-[#283353] hover:text-white font-bold text-[16px] px-8 py-4 rounded-xl border-2 border-[#283353] transition-all duration-300"
              >
                <span>Ver Catálogo</span>
              </Link>
            </div>

            {/* Selos rápidos */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-xs sm:text-[13px] font-semibold text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#283353] stroke-[3]" />
                Arte própria ou catálogo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#283353] stroke-[3]" />
                Orçamento multi-produtos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#283353] stroke-[3]" />
                Envio para todo o Brasil
              </span>
            </div>
          </div>

          {/* Right Visual Showcase Composition / Carousel */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] pt-3 pb-4 px-2 sm:px-4">
              {/* Moldura amarela inclinada de fundo */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-5 bottom-3 bg-[#FFC300] rounded-[32px] border-2 border-[#283353] rotate-2"
              />

              {/* Visual Container Card */}
              <div
                className="relative z-10 w-full aspect-[4/5] rounded-[28px] bg-white border-[3px] border-[#283353] shadow-[0_24px_50px_-20px_rgba(40,51,83,0.35)] overflow-hidden group select-none"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {heroImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                      idx === currentIndex
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-105 z-0 pointer-events-none'
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`Produtos Personalizados Tenório Confecções - Foto ${idx + 1}`}
                      fill
                      priority={idx === 0}
                      unoptimized
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent" />
                  </div>
                ))}

                {/* Floating Badge 1 */}
                <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md border border-[#E5E7EB] px-3.5 py-2 rounded-2xl flex items-center gap-2.5 shadow-lg">
                  <div className="w-8 h-8 rounded-xl bg-[#283353] text-[#FFC300] flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#64748B] font-semibold leading-none">
                      Qualidade Garantida
                    </p>
                    <p className="text-xs font-extrabold text-[#0F172A] mt-0.5">
                      Acabamento Premium
                    </p>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute bottom-4 right-4 z-20 bg-white/95 backdrop-blur-md border border-[#E5E7EB] px-3.5 py-2 rounded-2xl flex items-center gap-2.5 shadow-lg">
                  <div className="w-8 h-8 rounded-xl bg-[#FFC300] text-[#0F172A] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#64748B] font-semibold leading-none">
                      Atendimento Dedicado
                    </p>
                    <p className="text-xs font-extrabold text-[#0F172A] mt-0.5">
                      WhatsApp em Minutos
                    </p>
                  </div>
                </div>

                {/* Carousel Navigation Arrows */}
                {heroImages.length > 1 && (
                  <>
                    <button
                      onClick={handlePrev}
                      aria-label="Imagem anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-[#FFC300] text-[#0F172A] border border-[#E5E7EB] flex items-center justify-center transition-all opacity-90 lg:opacity-0 lg:group-hover:opacity-100 shadow-lg active:scale-95"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      aria-label="Próxima imagem"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-[#FFC300] text-[#0F172A] border border-[#E5E7EB] flex items-center justify-center transition-all opacity-90 lg:opacity-0 lg:group-hover:opacity-100 shadow-lg active:scale-95"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Indicator Dots */}
                    <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-[#E5E7EB] px-2.5 py-1.5 rounded-full shadow-sm">
                      {heroImages.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentIndex(i)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === currentIndex
                              ? 'w-5 bg-[#283353]'
                              : 'w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                          }`}
                          title={`Ir para imagem ${i + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
