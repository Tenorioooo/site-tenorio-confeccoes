'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useQuoteCart } from '@/lib/cart';
import { toast } from 'sonner';
import {
  Sparkles,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  Calendar,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  Upload,
  ArrowRight,
} from 'lucide-react';
import { formatWhatsAppMessage, buildWhatsAppUrl } from '@/lib/utils';
import { formatCurrency } from '@/lib/pricing';
import { trackEvent } from '@/lib/analytics';

export default function QuotePage() {
  const router = useRouter();
  const { items, addItem, removeItem, updateQuantity, clearCart, totalQuantity, estimatedTotalPrice } = useQuoteCart();

  // Customer Data Form
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('SP');
  const [desiredDate, setDesiredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(true);

  // Quick product add form state (if cart empty or user wants to add item right here)
  const [quickProduct, setQuickProduct] = useState('Camiseta Personalizada 100% Algodão');
  const [quickPrintCode, setQuickPrintCode] = useState('EST-001');
  const [quickQty, setQuickQty] = useState(20);

  const [submitting, setSubmitting] = useState(false);

  const handleAddQuickItem = () => {
    addItem({
      productName: quickProduct,
      printCode: quickPrintCode,
      printName: `Estampa ${quickPrintCode}`,
      quantity: quickQty,
      sizes: { M: Math.floor(quickQty / 2), G: Math.ceil(quickQty / 2) },
      customizationPositions: ['Frente'],
      hasCustomArt: false,
    });
    toast.success('Item adicionado à solicitação!');
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      toast.error('Adicione pelo menos um produto ao seu orçamento.');
      return;
    }

    if (!customerName.trim() || !whatsapp.trim()) {
      toast.error('Por favor, informe seu Nome e WhatsApp.');
      return;
    }

    if (!consent) {
      toast.error('É necessário autorizar o contato da Tenório Confecções.');
      return;
    }

    setSubmitting(true);
    trackEvent('start_quote', { itemsCount: items.length });

    try {
      // Coletar arquivos de arte customizada de todos os itens do carrinho
      const allFiles: Array<{ url: string; name: string; size?: number; mimeType?: string }> = [];
      items.forEach((item) => {
        if (item.customArtFiles && Array.isArray(item.customArtFiles)) {
          item.customArtFiles.forEach((f) => {
            if (f && f.url) {
              allFiles.push({
                url: f.url,
                name: f.name || 'arte_cliente',
                size: f.size || 0,
                mimeType: f.mimeType || 'image/jpeg',
              });
            }
          });
        }
      });

      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          whatsapp,
          email: email || undefined,
          city: city || undefined,
          state: state || undefined,
          desiredDate: desiredDate || undefined,
          notes: notes || undefined,
          items,
          files: allFiles,
        }),
      });

      if (res.ok) {
        const quoteData = await res.json();
        const quoteCode = quoteData.quoteCode;

        // Build WhatsApp Message String
        const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
        const messageText = formatWhatsAppMessage({
          customerName,
          whatsapp,
          email,
          city,
          state,
          desiredDate,
          notes,
          quoteCode,
          items,
          files: allFiles,
          estimatedTotal: estimatedTotalPrice > 0 ? estimatedTotalPrice : undefined,
          baseUrl,
        });

        // Store encoded message for success page
        localStorage.setItem('tenorio_last_quote', JSON.stringify({ quoteCode, messageText }));

        clearCart();
        trackEvent('submit_quote', { quoteCode });
        toast.success(`Orçamento ${quoteCode} gerado com sucesso!`);

        router.push(`/orcamento/sucesso?code=${quoteCode}`);
      } else {
        const errData = await res.json();
        toast.error(errData.error || 'Erro ao gerar solicitação de orçamento.');
      }
    } catch (err) {
      toast.error('Erro de comunicação ao enviar orçamento.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
        {/* Banner Header */}
        <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[28px] p-7 sm:p-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
              MONTE SEU ORÇAMENTO
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
              Solicitação de{' '}
              <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
                Orçamento
              </span>
            </h1>
            <p className="text-[#64748B] text-base font-medium leading-relaxed">
              Revise os produtos adicionados, informe os dados de entrega e envie sua solicitação diretamente para o nosso atendimento no WhatsApp.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmitQuote} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Items Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#FFC300]/25 rounded-xl text-[#283353]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-xl text-[#0F172A]">Produtos Selecionados</h2>
                    <p className="text-xs font-medium text-[#64748B]">
                      {totalQuantity} {totalQuantity === 1 ? 'unidade no total' : 'unidades no total'}
                    </p>
                  </div>
                </div>

                <Link
                  href="/produtos"
                  className="text-xs font-extrabold text-[#283353] hover:underline inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Adicionar Mais Produtos</span>
                </Link>
              </div>

              {/* Items List */}
              {items.length === 0 ? (
                <div className="py-8 text-center space-y-4">
                  <p className="text-[#64748B] text-sm font-medium">Seu orçamento ainda não possui produtos.</p>
                  <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 space-y-4 max-w-md mx-auto text-left">
                    <h4 className="font-extrabold text-[#0F172A] text-sm">Adição Rápida de Produto:</h4>
                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="text-[#64748B] font-bold block mb-1">Produto:</label>
                        <select
                          value={quickProduct}
                          onChange={(e) => setQuickProduct(e.target.value)}
                          className="w-full bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl p-2.5 text-[#0F172A] font-medium"
                        >
                          <option value="Camiseta Personalizada 100% Algodão">Camiseta Personalizada 100% Algodão</option>
                          <option value="Camiseta Dry Fit Esportiva">Camiseta Dry Fit Esportiva</option>
                          <option value="Moletom Canguru Personalizado">Moletom Canguru Personalizado</option>
                          <option value="Caneca Porcelana AAA 325ml">Caneca Porcelana AAA 325ml</option>
                          <option value="Abadá Personalizado Eventos">Abadá Personalizado Eventos</option>
                          <option value="Wind Banner Publicitário">Wind Banner Publicitário</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[#64748B] font-bold block mb-1">Estampa (Código):</label>
                          <input
                            type="text"
                            value={quickPrintCode}
                            onChange={(e) => setQuickPrintCode(e.target.value.toUpperCase())}
                            className="w-full bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl p-2.5 text-[#0F172A] font-bold"
                          />
                        </div>
                        <div>
                          <label className="text-[#64748B] font-bold block mb-1">Quantidade:</label>
                          <input
                            type="number"
                            value={quickQty}
                            onChange={(e) => setQuickQty(Number(e.target.value))}
                            className="w-full bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl p-2.5 text-[#0F172A] font-bold"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleAddQuickItem}
                        className="w-full bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold py-3 rounded-xl shadow-xs transition-all"
                      >
                        Adicionar Este Produto
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const sizesStr = Object.entries(item.sizes || {})
                      .filter(([, q]) => q > 0)
                      .map(([s, q]) => `${s}: ${q}`)
                      .join(' | ');

                    return (
                      <div
                        key={item.id}
                        className="bg-white border border-[#E5E7EB] rounded-2xl p-4 sm:p-5 flex gap-4 relative group"
                      >
                        <div className="w-16 h-16 rounded-xl bg-[#F4F5F7] shrink-0 overflow-hidden relative border border-[#E5E7EB]">
                          {item.productImage || item.printImage ? (
                            <Image
                              src={item.productImage || item.printImage || ''}
                              alt={item.productName}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] font-extrabold text-[#64748B]">
                              TENÓRIO
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0 pr-6 space-y-1">
                          <h4 className="font-extrabold text-[#0F172A] text-base">{item.productName}</h4>

                          {item.printCode && (
                            <p className="text-xs text-[#283353] font-bold">
                              Estampa: {item.printCode} ({item.printName || 'Catálogo'})
                            </p>
                          )}
                          {item.hasCustomArt && (
                            <div className="space-y-1 py-1">
                              <p className="text-xs text-[#16A34A] font-bold flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Arte própria do cliente anexada</span>
                              </p>
                              {item.customArtFiles && item.customArtFiles.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                  {item.customArtFiles.map((f, fIdx) => (
                                    <div
                                      key={fIdx}
                                      className="inline-flex items-center gap-1.5 bg-[#F8F9FA] border border-[#E5E7EB] rounded-lg px-2 py-1 text-[11px] text-[#334155]"
                                    >
                                      <FileText className="w-3 h-3 text-[#16A34A]" />
                                      <span className="truncate max-w-[140px] font-medium">{f.name}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {sizesStr && (
                            <p className="text-xs text-[#64748B]">
                              Tamanhos: <span className="text-[#0F172A] font-semibold">{sizesStr}</span>
                            </p>
                          )}

                          {item.customizationPositions && item.customizationPositions.length > 0 && (
                            <p className="text-xs text-[#64748B]">
                              Locais: <span className="text-[#0F172A] font-semibold">{item.customizationPositions.join(', ')}</span>
                            </p>
                          )}

                          <div className="flex items-center justify-between gap-3 pt-2">
                            <div className="flex items-center bg-[#F8F9FA] border border-[#E5E7EB] rounded-lg">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1.5 text-[#64748B] hover:text-[#0F172A]"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-3 text-xs font-extrabold text-[#0F172A]">
                                {item.quantity} un
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1.5 text-[#64748B] hover:text-[#0F172A]"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            {item.unitPrice && item.unitPrice > 0 ? (
                              <div className="text-right">
                                <div className="text-[10px] text-[#64748B]">{formatCurrency(item.unitPrice)}/un</div>
                                <div className="text-sm font-extrabold text-[#16A34A]">
                                  {formatCurrency(item.totalPrice || item.unitPrice * item.quantity)}
                                </div>
                              </div>
                            ) : null}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="absolute top-4 right-4 text-[#94A3B8] hover:text-[#EF4444] p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Financial Summary */}
            {estimatedTotalPrice > 0 && (
              <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-[24px] p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 border-b border-[#A7F3D0] pb-3">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <h3 className="font-extrabold text-[#166534] text-sm">Resumo Financeiro Estimado</h3>
                </div>
                <div className="space-y-2">
                  {items.map((item) => {
                    const itemTotal = item.totalPrice || (item.unitPrice ? item.unitPrice * item.quantity : 0);
                    if (!item.unitPrice || item.unitPrice === 0) return null;
                    return (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="text-[#166534] font-medium truncate max-w-[60%]">{item.productName} ({item.quantity} un)</span>
                        <span className="text-[#0F172A] font-extrabold">{formatCurrency(itemTotal)}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#A7F3D0]">
                  <span className="text-sm font-extrabold text-[#166534]">TOTAL ESTIMADO:</span>
                  <span className="text-xl font-extrabold text-[#16A34A]">{formatCurrency(estimatedTotalPrice)}</span>
                </div>
                <p className="text-[10px] text-[#15803D]">
                  * Estimativa baseada na tabela de preços por quantidade. Valores sujeitos a confirmação.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Customer Details & Dispatch */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] p-6 sm:p-8 space-y-6 sticky top-24">
              <div className="border-b border-[#E5E7EB] pb-4">
                <h3 className="font-extrabold text-xl text-[#0F172A]">Seus Dados para Contato</h3>
                <p className="text-xs font-medium text-[#64748B]">Preencha as informações para encaminharmos a proposta.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-[#283353] font-extrabold block">Nome Completo *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: João da Silva"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white border border-[#E5E7EB] rounded-xl pl-9 pr-3 py-3 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[#283353] font-extrabold block">WhatsApp (DDD + Número) *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: (18) 99179-5656"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full bg-white border border-[#E5E7EB] rounded-xl pl-9 pr-3 py-3 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[#283353] font-extrabold block">E-mail (opcional)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                    <input
                      type="email"
                      placeholder="Ex: seuemail@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-[#E5E7EB] rounded-xl pl-9 pr-3 py-3 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 space-y-1">
                    <label className="text-[#283353] font-extrabold block">Cidade</label>
                    <input
                      type="text"
                      placeholder="Ex: Andradina"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-white border border-[#E5E7EB] rounded-xl px-3 py-3 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[#283353] font-extrabold block">UF</label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                    >
                      <option value="PE">PE</option>
                      <option value="PB">PB</option>
                      <option value="AL">AL</option>
                      <option value="CE">CE</option>
                      <option value="RN">RN</option>
                      <option value="BA">BA</option>
                      <option value="SP">SP</option>
                      <option value="RJ">RJ</option>
                      <option value="MG">MG</option>
                      <option value="OUTRO">Outro</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[#283353] font-extrabold block">Quando você precisa receber o pedido?</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                    <input
                      type="date"
                      value={desiredDate}
                      onChange={(e) => setDesiredDate(e.target.value)}
                      className="w-full bg-white border border-[#E5E7EB] rounded-xl pl-9 pr-3 py-3 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[#283353] font-extrabold block">Detalhes &amp; Observações Gerais</label>
                  <textarea
                    placeholder="Ex: Preciso das camisetas para um evento no dia 15/10. Gostaria de prazo de produção express."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#283353] focus:outline-none h-20 resize-none"
                  />
                </div>

                <label className="flex items-start gap-2 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded accent-[#283353]"
                  />
                  <span className="text-[11px] text-[#64748B] font-medium">
                    Autorizo o contato da Tenório Confecções para tratar deste orçamento e apresentar a proposta comercial.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting || items.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-extrabold py-4 rounded-xl shadow-sm text-sm transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-50"
              >
                <Sparkles className="w-5 h-5" />
                <span>{submitting ? 'Gerando Orçamento...' : 'Enviar Orçamento pelo WhatsApp'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
