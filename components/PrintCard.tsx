'use client';

import React from 'react';
import Image from 'next/image';
import { useFavorites } from '@/lib/favorites';
import { Heart, Scale, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export interface PrintData {
  id: string;
  code: string;
  name: string;
  tags: string;
  imageUrl: string;
  categories?: { category: { name: string } }[];
}

interface PrintCardProps {
  print: PrintData;
  onSelect?: (print: PrintData) => void;
  onCompareToggle?: (print: PrintData) => void;
  isComparing?: boolean;
}

export function PrintCard({
  print,
  onSelect,
  onCompareToggle,
  isComparing,
}: PrintCardProps) {
  const { isPrintFavorite, toggleFavoritePrint } = useFavorites();
  const isFav = isPrintFavorite(print.code);

  let parsedTags: string[] = [];
  try {
    parsedTags =
      typeof print.tags === 'string' ? JSON.parse(print.tags) : print.tags || [];
  } catch (e) {
    parsedTags = [];
  }

  return (
    <div className="group bg-white border-2 border-[#EEEEEE] hover:border-[#283353]/30 rounded-[24px] overflow-hidden shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)] hover:shadow-[0_18px_36px_-18px_rgba(40,51,83,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
      {/* Image Thumbnail */}
      <div className="relative h-40 sm:h-64 w-full bg-[#FAFAFA] overflow-hidden">
        <Image
          src={print.imageUrl}
          alt={`${print.code} - ${print.name}`}
          fill
          className="object-contain p-2.5 group-hover:scale-105 transition-transform duration-500"
        />

        {/* Favorite Heart Button */}
        <button
          onClick={() => toggleFavoritePrint(print.code)}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full border transition-all shadow-sm ${
            isFav
              ? 'bg-[#EF4444] text-white border-[#EF4444]'
              : 'bg-white/90 text-[#64748B] border-[#E5E7EB] hover:text-[#EF4444]'
          }`}
          title={isFav ? 'Remover estampa dos favoritos' : 'Favoritar estampa'}
        >
          <Heart className={`w-3.5 sm:w-4 h-3.5 sm:h-4 ${isFav ? 'fill-white' : ''}`} />
        </button>

        {/* EST Code Badge */}
        <span className="absolute top-2.5 left-2.5 bg-[#FFC300] text-[#0F172A] font-extrabold text-[10px] sm:text-xs px-2.5 py-1 rounded-full shadow-xs tracking-wide">
          {print.code}
        </span>

        {/* Category Badges */}
        {print.categories && print.categories.length > 0 && (
          <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1 bg-white/95 backdrop-blur-sm border border-[#E5E7EB] px-2.5 py-0.5 rounded-full shadow-xs">
            {print.categories.slice(0, 1).map((c, idx) => (
              <span key={idx} className="text-[9px] sm:text-[10px] font-bold text-[#283353]">
                {c.category.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Body Information */}
      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <h3 className="font-extrabold text-xs sm:text-base text-[#0F172A] group-hover:text-[#283353] transition-colors line-clamp-1">
            {print.name}
          </h3>

          {parsedTags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {parsedTags.slice(0, 2).map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[9px] sm:text-[10px] bg-[#F4F5F7] text-[#64748B] font-semibold px-2 py-0.5 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div
          className={`grid ${
            onCompareToggle ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          } gap-1.5 sm:gap-2 pt-2 border-t border-[#F1F5F9]`}
        >
          {onCompareToggle && (
            <button
              onClick={() => onCompareToggle(print)}
              className={`hidden sm:flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 rounded-xl border transition-all ${
                isComparing
                  ? 'bg-[#283353] text-white border-[#283353]'
                  : 'bg-[#F4F5F7] hover:bg-[#E5E7EB] text-[#475569] border-[#E5E7EB]'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>{isComparing ? 'Comparando' : 'Comparar'}</span>
            </button>
          )}

          <button
            onClick={() => {
              if (onSelect) onSelect(print);
              else {
                toast.success(
                  `Estampa ${print.code} selecionada! Acesse a montagem de orçamento.`
                );
              }
            }}
            className="w-full flex items-center justify-center gap-1 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] text-[10px] sm:text-xs font-extrabold py-2 sm:py-2.5 rounded-xl shadow-xs transition-all active:scale-95"
          >
            <Sparkles className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span>Usar Estampa</span>
          </button>
        </div>
      </div>
    </div>
  );
}
