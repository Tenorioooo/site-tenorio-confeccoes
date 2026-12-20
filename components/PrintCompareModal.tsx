'use client';

import React from 'react';
import Image from 'next/image';
import { PrintData } from './PrintCard';
import { X, Scale, Sparkles } from 'lucide-react';

interface PrintCompareModalProps {
  prints: PrintData[];
  onClose: () => void;
  onSelectPrint: (print: PrintData) => void;
}

export function PrintCompareModal({
  prints,
  onClose,
  onSelectPrint,
}: PrintCompareModalProps) {
  if (!prints || prints.length === 0) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0F172A]/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-[#E5E7EB] rounded-[28px] max-w-5xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#FFC300]/25 rounded-xl text-[#283353]">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-xl text-[#0F172A]">
                Comparação de Estampas
              </h2>
              <p className="text-xs font-medium text-[#64748B]">
                Visualização lado a lado de {prints.length} estampa(s) selecionada(s)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#64748B] hover:text-[#0F172A] rounded-xl bg-[#F4F5F7] hover:bg-[#E5E7EB] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Side-by-side Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 max-h-[60vh] overflow-y-auto pr-1">
          {prints.map((p) => {
            let tags: string[] = [];
            try {
              tags =
                typeof p.tags === 'string' ? JSON.parse(p.tags) : p.tags || [];
            } catch (e) {
              tags = [];
            }

            return (
              <div
                key={p.id}
                className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-2xl p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="relative h-48 w-full rounded-xl overflow-hidden bg-white border border-[#E5E7EB]">
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      fill
                      className="object-contain p-2"
                    />
                    <span className="absolute top-2 left-2 bg-[#FFC300] text-[#0F172A] font-extrabold text-xs px-2.5 py-0.5 rounded-full shadow-xs">
                      {p.code}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-[#0F172A] text-base">
                      {p.name}
                    </h4>
                    {p.categories?.map((c, idx) => (
                      <p
                        key={idx}
                        className="text-xs font-bold text-[#283353] mt-0.5"
                      >
                        {c.category.name}
                      </p>
                    ))}
                  </div>

                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {tags.map((t, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-semibold bg-white text-[#64748B] px-2 py-0.5 rounded-full border border-[#E5E7EB]"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onSelectPrint(p)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold text-xs py-2.5 rounded-xl transition-all shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Usar no Orçamento</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
