'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Star, BadgeCheck, Heart } from 'lucide-react';

interface TestimonialItem {
  id?: string;
  name: string;
  city: string;
  text: string;
  rating: number;
  image?: string | null;
  tag?: string;
  active?: boolean;
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Carlos Eduardo M.',
    city: 'Andradina - SP',
    text: 'Excelente qualidade e acabamento impecável! As camisetas da nossa empresa ficaram exatamente como projetamos, e a estampa em DTF tem altíssima definição.',
    rating: 5,
    tag: 'Empresa',
  },
  {
    name: 'Mariana Silva',
    city: 'Três Lagoas - MS',
    text: 'Fizemos os moletons e canecas para a nossa turma de formatura. O tecido é super macio, quente e a estampa não desbota. Entrega antes do prazo!',
    rating: 5,
    tag: 'Terceirão & Evento',
  },
  {
    name: 'Roberto Alencar',
    city: 'Castilho - SP',
    text: 'Atendimento nota 10 pelo WhatsApp! Ajustaram nossa arte e as camisas polo da nossa equipe comercial vestem super bem. Recomendamos de olhos fechados!',
    rating: 5,
    tag: 'Uniformes',
  },
];

export function TestimonialsSection() {
  const [testimonials, setTestimonials] =
    useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const res = await fetch('/api/testimonials');
        if (res.ok) {
          const data = await res.json();
          const activeOnly = Array.isArray(data)
            ? data.filter((t: any) => t.active !== false)
            : [];
          if (activeOnly.length > 0) {
            setTestimonials(activeOnly);
          }
        }
      } catch (err) {
        console.error('Erro ao carregar depoimentos:', err);
      }
    }
    loadTestimonials();
  }, []);

  const avgRating = useMemo(() => {
    if (testimonials.length === 0) return '5.0';
    const sum = testimonials.reduce((acc, t) => acc + (t.rating || 5), 0);
    return (sum / testimonials.length).toFixed(1);
  }, [testimonials]);

  return (
    <section className="py-16 sm:py-24 bg-white text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-tight inline-flex items-center justify-center gap-3 flex-wrap">
            <span>Nossas Avaliações</span>
            <Heart className="w-8 h-8 text-[#EF4444] fill-[#EF4444]" />
          </h2>

          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-sm font-bold">
              <Star className="w-4 h-4 fill-[#FFC300] text-[#FFC300]" />
              <span>Avaliação {avgRating} de 5</span>
            </span>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => {
            const initials = t.name
              .split(' ')
              .slice(0, 2)
              .map((n) => n[0])
              .join('')
              .toUpperCase();

            return (
              <div
                key={t.id || idx}
                className="bg-[#FAFAFA] border border-[#EEEEEE] rounded-[22px] p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-300"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {t.image ? (
                        <img
                          src={t.image}
                          alt={t.name}
                          className="w-11 h-11 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-[#283353] text-white font-bold text-sm flex items-center justify-center shrink-0">
                          {initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-bold text-[#0F172A] truncate">
                            {t.name}
                          </h4>
                          <BadgeCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                        </div>
                        {t.city && (
                          <p className="text-xs font-medium text-[#64748B] truncate">
                            {t.city}
                          </p>
                        )}
                      </div>
                    </div>

                    {t.tag && (
                      <span className="text-[10px] font-bold text-[#283353] bg-[#FFC300]/25 px-2.5 py-1 rounded-full uppercase shrink-0">
                        {t.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5">
                    {[...Array(t.rating || 5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#FFC300] text-[#FFC300]"
                      />
                    ))}
                  </div>

                  <p className="text-sm text-[#334155] leading-relaxed font-medium">
                    &ldquo;{t.text}&rdquo;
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
