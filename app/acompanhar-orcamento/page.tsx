'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Printer,
  Download,
  MessageCircle,
  ArrowLeft,
  FileText,
  Sparkles,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { toast } from 'sonner';
import { formatCurrency } from '@/lib/pricing';

function TrackQuoteContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get('code') || '';
  const shouldAutoPrint = searchParams.get('print') === 'true';

  const [code, setCode] = useState(initialCode);
  const [quote, setQuote] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [waNumber, setWaNumber] = useState('5518991795656');

  const statuses = [
    'Recebido',
    'Em análise',
    'Aguardando informações',
    'Orçamento enviado',
    'Aguardando aprovação',
    'Em produção',
    'Finalizado',
  ];

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.whatsapp_number) {
          const clean = data.whatsapp_number.replace(/\D/g, '');
          setWaNumber(clean.startsWith('55') ? clean : `55${clean}`);
        }
      })
      .catch(() => {});
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!code.trim()) {
      toast.error('Digite o código do orçamento.');
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/quotes/${code.trim().toUpperCase()}`);
      if (res.ok) {
        const data = await res.json();
        setQuote(data);

        if (shouldAutoPrint) {
          setTimeout(() => {
            window.print();
          }, 600);
        }
      } else {
        setQuote(null);
      }
    } catch (err) {
      console.error(err);
      setQuote(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialCode) {
      handleSearch();
    }
  }, [initialCode]);

  const currentStatusIndex = quote ? statuses.indexOf(quote.status) : -1;

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppContact = () => {
    if (!quote) return;
    const msg = `Olá! Gostaria de falar sobre o meu orçamento *${quote.quoteCode}* emitido no site da Tenório Confecções.`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
      {/* Banner Header (Hidden on print) */}
      <div className="text-center max-w-2xl mx-auto space-y-3 print:hidden">
        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
          CONSULTA ONLINE &amp; PROPOSTA
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
          Acompanhe seu{' '}
          <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
            Orçamento
          </span>
        </h1>
        <p className="text-[#64748B] text-base font-medium">
          Consulte o status da sua produção ou baixe a proposta comercial em PDF.
        </p>
      </div>

      {/* Search Input Box (Hidden on print) */}
      <form
        onSubmit={handleSearch}
        className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] p-6 sm:p-8 space-y-4 max-w-xl mx-auto print:hidden"
      >
        <label className="text-xs font-extrabold text-[#283353] uppercase tracking-wider block text-center">
          Digite seu código de orçamento:
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            placeholder="Ex: ORC-2026-000184"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            className="flex-1 bg-white border border-[#E5E7EB] rounded-xl px-4 py-3.5 text-base font-extrabold text-[#0F172A] uppercase text-center placeholder-[#94A3B8] focus:border-[#283353] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold px-6 py-3.5 rounded-xl shadow-xs transition-all text-sm"
          >
            {loading ? 'Buscando...' : 'Consultar'}
          </button>
        </div>
      </form>

      {/* Results Section */}
      {searched && !loading && (
        <div className="space-y-8">
          {!quote ? (
            <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] p-8 text-center space-y-3 max-w-md mx-auto print:hidden">
              <AlertCircle className="w-10 h-10 text-[#283353] mx-auto" />
              <h3 className="text-lg font-extrabold text-[#0F172A]">Orçamento não localizado</h3>
              <p className="text-xs text-[#64748B] font-medium leading-relaxed">
                Não encontramos nenhuma solicitação com o código{' '}
                <span className="font-mono text-[#283353] font-extrabold">{code}</span>. Verifique a digitação ou
                entre em contato pelo WhatsApp.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-[#E5E7EB] rounded-[28px] p-6 sm:p-10 space-y-8 shadow-[0_16px_40px_-24px_rgba(40,51,83,0.18)] print:bg-white print:text-black print:border-none print:shadow-none print:p-0">
              {/* Header exclusivo para impressão */}
              <div className="hidden print:flex items-center justify-between border-b-2 border-black pb-4 mb-4">
                <div>
                  <h2 className="text-2xl font-black tracking-tight text-black">TENÓRIO CONFECÇÕES</h2>
                  <p className="text-xs text-gray-700">Andradina - SP • Atendimento para todo o Brasil</p>
                  <p className="text-xs text-gray-700">WhatsApp: +55 (18) 99179-5656 • tenorioconfeccoes.of@gmail.com</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold uppercase text-gray-600 block">PROPOSTA COMERCIAL</span>
                  <span className="text-xl font-mono font-black text-black">{quote.quoteCode}</span>
                  <p className="text-xs text-gray-600">
                    Emissão: {new Date(quote.createdAt || Date.now()).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>

              {/* Action Toolbar on Screen */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] pb-6 print:hidden">
                <div>
                  <span className="text-xs text-[#64748B] font-semibold">Código do Orçamento</span>
                  <h3 className="font-mono text-2xl font-extrabold text-[#283353] tracking-wider">
                    {quote.quoteCode}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 bg-[#F4F5F7] hover:bg-[#E5E7EB] text-[#0F172A] font-bold px-4 py-2.5 rounded-xl border border-[#E5E7EB] text-xs transition-all active:scale-95"
                  >
                    <Printer className="w-4 h-4 text-[#283353]" />
                    <span>Imprimir / Salvar PDF</span>
                  </button>

                  <button
                    onClick={handleWhatsAppContact}
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20" />
                    <span>Falar no WhatsApp</span>
                  </button>
                </div>
              </div>

              {/* Customer & Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] text-xs print:bg-gray-50 print:border-gray-200 print:text-black">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#64748B] print:text-gray-500 block">Cliente:</span>
                  <p className="font-extrabold text-[#0F172A] text-sm print:text-black">{quote.customerName}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#64748B] print:text-gray-500 block">WhatsApp:</span>
                  <p className="font-bold text-[#334155] print:text-black">{quote.whatsapp}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#64748B] print:text-gray-500 block">Localidade:</span>
                  <p className="font-bold text-[#334155] print:text-black">
                    {quote.city || 'Não informada'}{quote.state ? ` - ${quote.state}` : ''}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#64748B] print:text-gray-500 block">Prazo Desejado:</span>
                  <p className="font-bold text-[#334155] print:text-black">{quote.desiredDate || 'A combinar'}</p>
                </div>
              </div>

              {/* Status Timeline (Hidden on Print) */}
              <div className="space-y-4 print:hidden">
                <h4 className="text-xs font-extrabold text-[#283353] uppercase tracking-widest">
                  Status Atual da Produção:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {statuses.map((st, idx) => {
                    const isPast = currentStatusIndex > idx;
                    const isCurrent = currentStatusIndex === idx;

                    return (
                      <div
                        key={st}
                        className={`p-3.5 rounded-2xl border transition-all ${
                          isCurrent
                            ? 'bg-[#FFFBEB] border-[#FFC300] text-[#0F172A] shadow-xs'
                            : isPast
                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#166534]'
                            : 'bg-[#F8F9FA] border-[#E5E7EB] text-[#94A3B8]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          {isPast || isCurrent ? (
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${
                                isCurrent ? 'text-[#283353] animate-pulse' : 'text-[#16A34A]'
                              }`}
                            />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-[#94A3B8]" />
                          )}
                          <span className="text-[10px] font-extrabold uppercase">Etapa {idx + 1}</span>
                        </div>
                        <p className="font-bold text-xs leading-snug">{st}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items Table */}
              <div className="space-y-3 border-t border-[#E5E7EB] pt-6 text-xs print:border-gray-300">
                <h4 className="font-extrabold text-[#0F172A] text-sm print:text-black">
                  Itens e Especificações Solicitadas:
                </h4>

                <div className="border border-[#E5E7EB] rounded-2xl overflow-hidden print:border-gray-300">
                  <table className="w-full text-left">
                    <thead className="bg-[#F8F9FA] text-[#283353] font-extrabold border-b border-[#E5E7EB] print:bg-gray-100 print:text-black print:border-gray-300">
                      <tr>
                        <th className="py-3 px-4">Item / Produto</th>
                        <th className="py-3 px-4">Estampa / Arte</th>
                        <th className="py-3 px-4">Tamanhos / Grade</th>
                        <th className="py-3 px-4 text-right">Qtd</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9] print:divide-gray-200">
                      {quote.items?.map((item: any, idx: number) => {
                        const sizesText = item.sizes && item.sizes.length > 0
                          ? item.sizes.map((s: any) => `${s.size}: ${s.quantity}`).join(', ')
                          : 'Tamanho único';

                        return (
                          <tr key={item.id || idx} className="hover:bg-[#F8F9FA] print:hover:bg-transparent">
                            <td className="py-3 px-4 font-bold text-[#0F172A] print:text-black">
                              {item.productName}
                              {item.notes && (
                                <p className="text-[10px] text-[#64748B] print:text-gray-600 font-normal mt-0.5">
                                  Obs: {item.notes}
                                </p>
                              )}
                            </td>
                            <td className="py-3 px-4 text-[#334155] print:text-gray-700">
                              {item.printCode ? (
                                <span className="font-mono text-[#283353] print:text-black font-bold">
                                  {item.printCode} {item.printName ? `(${item.printName})` : ''}
                                </span>
                              ) : item.hasCustomArt ? (
                                <span className="text-[#16A34A] print:text-black font-bold">
                                  Arte Própria Enviada
                                </span>
                              ) : (
                                <span className="text-[#94A3B8] print:text-gray-500">Sem estampa</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-[#475569] print:text-gray-700 font-mono text-[11px]">
                              {sizesText}
                            </td>
                            <td className="py-3 px-4 text-right font-extrabold text-[#283353] print:text-black text-sm">
                              {item.quantity} un
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {quote.estimatedTotal && quote.estimatedTotal > 0 && (
                  <div className="flex justify-end pt-3">
                    <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-4 py-2.5 text-right print:border-gray-300 print:bg-gray-50">
                      <span className="text-[11px] text-[#166534] print:text-gray-600 font-bold block">Total Estimado:</span>
                      <span className="text-lg font-extrabold text-[#16A34A] print:text-black">
                        {formatCurrency(quote.estimatedTotal)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Observações Gerais */}
              {quote.notes && (
                <div className="p-4 bg-[#F8F9FA] border border-[#E5E7EB] rounded-2xl text-xs space-y-1 print:bg-gray-50 print:border-gray-200">
                  <span className="font-extrabold text-[#0F172A] print:text-black block">Observações do Cliente:</span>
                  <p className="text-[#475569] print:text-gray-700 leading-relaxed">{quote.notes}</p>
                </div>
              )}

              {/* Rodapé Comercial exclusivo para Impressão */}
              <div className="hidden print:block pt-8 border-t border-gray-300 text-xs text-gray-700 space-y-4">
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div className="border-t border-gray-400 pt-2 text-center">
                    <p className="font-bold">TENÓRIO CONFECÇÕES</p>
                    <p className="text-[10px]">Departamento Comercial</p>
                  </div>
                  <div className="border-t border-gray-400 pt-2 text-center">
                    <p className="font-bold">{quote.customerName}</p>
                    <p className="text-[10px]">De acordo do Cliente</p>
                  </div>
                </div>
                <p className="text-[10px] text-gray-500 text-center pt-2">
                  Proposta gerada através do sistema online oficial da Tenório Confecções (www.tenorioconfeccoes.shop).
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TrackQuotePage() {
  return (
    <div className="py-12 sm:py-16 bg-white text-[#0F172A] min-h-screen">
      <Suspense fallback={<div className="py-20 text-center text-[#64748B]">Carregando...</div>}>
        <TrackQuoteContent />
      </Suspense>
    </div>
  );
}
