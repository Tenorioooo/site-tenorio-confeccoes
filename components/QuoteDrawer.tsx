'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useQuoteCart } from '@/lib/cart';
import {
  X,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Plus,
  Minus,
  TrendingDown,
} from 'lucide-react';
import { formatCurrency } from '@/lib/pricing';

export function QuoteDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    removeItem,
    updateQuantity,
    totalQuantity,
    clearCart,
    estimatedTotalPrice,
  } = useQuoteCart();

  if (!isDrawerOpen) return null;

  const hasPricing = items.some((i) => i.unitPrice && i.unitPrice > 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-md bg-white text-[#0F172A] shadow-2xl flex flex-col border-l border-[#E5E7EB]">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-[#E5E7EB] flex items-center justify-between bg-[#F8F9FA]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#FFC300]/25 rounded-xl text-[#283353]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-base sm:text-lg text-[#0F172A]">
                  Meu Orçamento
                </h2>
                <p className="text-xs font-medium text-[#64748B]">
                  {totalQuantity}{' '}
                  {totalQuantity === 1 ? 'peça acumulada' : 'peças acumuladas'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 text-[#64748B] hover:text-[#0F172A] rounded-xl bg-white hover:bg-[#E5E7EB] border border-[#E5E7EB] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-[#64748B] py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F4F5F7] flex items-center justify-center text-[#94A3B8]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[#0F172A] text-base">
                    Seu orçamento está vazio
                  </h3>
                  <p className="text-xs text-[#64748B] max-w-xs mt-1 leading-relaxed">
                    Navegue pelos produtos e adicione os itens desejados para solicitar seu orçamento personalizado.
                  </p>
                </div>
                <Link
                  href="/produtos"
                  onClick={() => setIsDrawerOpen(false)}
                  className="mt-2 inline-flex items-center gap-2 bg-[#FFC300] text-[#0F172A] px-6 py-3 rounded-xl font-extrabold text-sm shadow-sm hover:bg-[#EBB300] transition-all active:scale-95"
                >
                  Ver Produtos
                </Link>
              </div>
            ) : (
              items.map((item) => {
                const sizesSummary = Object.entries(item.sizes || {})
                  .filter(([, q]) => q > 0)
                  .map(([s, q]) => `${s}:${q}`)
                  .join(', ');

                const itemTotal =
                  item.totalPrice ||
                  (item.unitPrice ? item.unitPrice * item.quantity : 0);

                return (
                  <div
                    key={item.id}
                    className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-2xl p-3.5 sm:p-4 flex gap-3 relative group hover:border-[#283353]/30 transition-all"
                  >
                    <div className="w-16 h-16 rounded-xl bg-white shrink-0 overflow-hidden relative border border-[#E5E7EB]">
                      {item.productImage || item.printImage ? (
                        <Image
                          src={item.productImage || item.printImage || ''}
                          alt={item.productName}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-[#64748B] font-extrabold">
                          TENÓRIO
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 pr-6">
                      <h4 className="font-extrabold text-[#0F172A] text-xs sm:text-sm truncate">
                        {item.productName}
                      </h4>

                      {item.printCode && (
                        <p className="text-[11px] sm:text-xs text-[#283353] font-bold mt-0.5">
                          Estampa: {item.printCode}
                        </p>
                      )}
                      {item.hasCustomArt && (
                        <p className="text-[11px] sm:text-xs text-[#16A34A] font-bold mt-0.5">
                          Arte Própria Anexada
                        </p>
                      )}

                      {sizesSummary && (
                        <p className="text-[10px] sm:text-[11px] text-[#64748B] mt-1">
                          Tamanhos:{' '}
                          <span className="text-[#0F172A] font-semibold">
                            {sizesSummary}
                          </span>
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex items-center bg-white border border-[#E5E7EB] rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-[#64748B] hover:text-[#0F172A] active:scale-95"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-extrabold text-[#0F172A]">
                            {item.quantity} un
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-[#64748B] hover:text-[#0F172A] active:scale-95"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {item.unitPrice && item.unitPrice > 0 ? (
                          <div className="text-right">
                            <div className="text-[10px] text-[#64748B]">
                              {formatCurrency(item.unitPrice)}/un
                            </div>
                            <div className="text-xs font-extrabold text-[#16A34A]">
                              {formatCurrency(itemTotal)}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 text-[#94A3B8] hover:text-[#EF4444] p-1.5 transition-colors"
                      title="Remover do orçamento"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-[#E5E7EB] bg-[#F8F9FA] space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-[#64748B] font-medium">Total de Peças:</span>
                <span className="font-extrabold text-[#0F172A]">
                  {totalQuantity} unidades
                </span>
              </div>

              {hasPricing && estimatedTotalPrice > 0 && (
                <div className="flex items-center justify-between bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-[#16A34A]" />
                    <span className="text-xs font-bold text-[#166534]">
                      Valor Estimado Total:
                    </span>
                  </div>
                  <span className="text-base font-extrabold text-[#16A34A]">
                    {formatCurrency(estimatedTotalPrice)}
                  </span>
                </div>
              )}

              {!hasPricing && (
                <p className="text-[10px] sm:text-[11px] text-[#64748B]">
                  Os valores finais serão calculados de acordo com quantidade, personalização e prazo.
                </p>
              )}

              <Link
                href="/orcamento"
                onClick={() => setIsDrawerOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold py-3.5 rounded-xl shadow-sm transition-all text-xs sm:text-sm uppercase tracking-wide"
              >
                <Sparkles className="w-4 h-4" />
                <span>Revisar e Enviar Orçamento</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={clearCart}
                className="w-full text-center text-xs font-semibold text-[#64748B] hover:text-[#0F172A] py-1 transition-colors"
              >
                Limpar solicitação
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
