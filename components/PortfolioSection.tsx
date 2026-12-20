'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

const DEFAULT_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Camisetas Algodão Penteado - Evento Tech 2025',
    category: 'Camisetas',
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Abadás Sublimados - Bloco da Alegria',
    category: 'Abadás',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Uniformes Polos - Equipe Comercial',
    category: 'Empresas',
    image:
      'https://images.unsplash.com/photo-1625910513413-433a010d29a5?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '4',
    title: 'Moletons Flanelados - Turma de Medicina',
    category: 'Moletons',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '5',
    title: 'Canecas Porcelana AAA - Brinde Corporativo',
    category: 'Canecas',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '6',
    title: 'Wind Banner Publicitário - Posto & Conveniência',
    category: 'Bandeiras',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
  },
];

export function PortfolioSection() {
  const [portfolioItems, setPortfolioItems] =
    useState<PortfolioItem[]>(DEFAULT_PORTFOLIO_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    fetch('/api/portfolio')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.items && Array.isArray(data.items) && data.items.length > 0) {
          setPortfolioItems(data.items);
        }
      })
      .catch(() => {});
  }, []);

  const categories = [
    'Todos',
    ...Array.from(new Set(portfolioItems.map((i) => i.category))).filter(Boolean),
  ];

  const filteredItems =
    selectedCategory === 'Todos'
      ? portfolioItems
      : portfolioItems.filter(
          (item) => item.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <section className="py-16 sm:py-24 bg-[#F4F5F7] text-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
            PORTFÓLIO DE CLIENTES
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Alguns trabalhos que já <span className="text-[#FFC300]">produzimos</span>
          </h2>
          <p className="text-[#64748B] text-base font-medium">
            Confira a qualidade real das estampas, tecidos e acabamentos entregues para nossos clientes.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#283353] text-white shadow-sm'
                  : 'bg-white text-[#475569] hover:text-[#0F172A] border border-[#E5E7EB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative h-64 rounded-[24px] overflow-hidden bg-white border border-[#E5E7EB] cursor-pointer shadow-[0_12px_32px_-20px_rgba(40,51,83,0.2)] hover:shadow-[0_18px_40px_-18px_rgba(40,51,83,0.28)] transition-all duration-300"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent" />

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <span className="self-start bg-[#FFC300] text-[#0F172A] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase shadow-xs">
                  {item.category}
                </span>

                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-bold text-white text-base leading-tight">
                    {item.title}
                  </h3>
                  <div className="w-9 h-9 rounded-full bg-white text-[#0F172A] flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white border border-[#E5E7EB] rounded-[28px] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              onClick={() => setActiveItem(null)}
              aria-label="Fechar imagem"
              className="absolute top-4 right-4 z-10 p-2.5 text-[#0F172A] hover:bg-[#E5E7EB] bg-white/90 rounded-full border border-[#E5E7EB] transition-colors shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[60vh] w-full bg-[#F4F5F7]">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                unoptimized
                className="object-contain"
              />
            </div>

            <div className="p-6 bg-white flex items-center justify-between border-t border-[#E5E7EB]">
              <div>
                <span className="text-xs font-extrabold text-[#283353] uppercase tracking-wider">
                  {activeItem.category}
                </span>
                <h3 className="text-lg font-extrabold text-[#0F172A] mt-1">
                  {activeItem.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
