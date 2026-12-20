'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Sparkles,
  MessageCircle,
  ArrowLeft,
  Search,
  CheckCircle2,
  Copy,
  FileText,
} from 'lucide-react';
import { toast } from 'sonner';
import { trackEvent } from '@/lib/analytics';

function SuccessContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get('code') || 'ORC-2026-000184';

  const [messageText, setMessageText] = useState('');
  const [waNumber, setWaNumber] = useState('5518991795656');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tenorio_last_quote');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.messageText) {
          setMessageText(parsed.messageText);
        }
      }
    } catch (e) {}

    fetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.whatsapp_number) {
          const clean = data.whatsapp_number.replace(/\D/g, '');
          setWaNumber(clean.startsWith('55') ? clean : `55${clean}`);
        }
      })
      .catch(() => {});

    trackEvent('quote_completed', { code });
  }, [code]);

  const handleOpenWhatsApp = () => {
    trackEvent('click_whatsapp', { code });
    const textToSend =
      messageText ||
      `Olá! Fiz um orçamento no site da Tenório Confecções. Meu código de orçamento é ${code}.`;
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    toast.success(`Código ${code} copiado para a área de transferência!`);
  };

  return (
    <div className="max-w-2xl w-full mx-auto px-5 text-center space-y-8">
      <div className="w-20 h-20 rounded-full bg-[#DCFCE7] border-2 border-[#16A34A] text-[#16A34A] flex items-center justify-center mx-auto shadow-md animate-bounce">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-3">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#0F172A] bg-[#FFC300] px-4 py-1.5 rounded-full">
          Solicitação Recebida
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
          Orçamento enviado com sucesso!
        </h1>
        <p className="text-[#64748B] text-base font-medium max-w-lg mx-auto leading-relaxed">
          Sua solicitação foi registrada no nosso sistema. Nossa equipe analisará os detalhes do produto e entrará em contato para passar os valores exatos.
        </p>
      </div>

      {/* Quote Code Display Card */}
      <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] p-6 sm:p-8 space-y-4 shadow-[0_16px_40px_-24px_rgba(40,51,83,0.18)] max-w-md mx-auto">
        <p className="text-xs text-[#64748B] uppercase tracking-widest font-extrabold">
          Código Identificador do Orçamento
        </p>
        <div className="flex items-center justify-center gap-3 bg-white border border-[#E5E7EB] rounded-2xl p-4">
          <span className="font-mono font-extrabold text-2xl sm:text-3xl text-[#283353] tracking-wider">
            {code}
          </span>
          <button
            onClick={handleCopyCode}
            className="p-2 text-[#64748B] hover:text-[#0F172A] rounded-lg hover:bg-[#F4F5F7] transition-colors"
            title="Copiar código"
          >
            <Copy className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[11px] text-[#64748B] font-medium">
          Guarde este código para acompanhar o status da produção e atendimento.
        </p>
        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-3 text-[11px] text-[#166534] font-medium text-left flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
          <span>
            Os links das suas artes e a cotação detalhada já foram formatados automaticamente na sua mensagem do WhatsApp!
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-lg mx-auto">
        <button
          onClick={handleOpenWhatsApp}
          className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-extrabold py-4 px-5 rounded-xl shadow-sm text-sm transition-all hover:-translate-y-0.5 active:scale-95"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
          <span>Abrir no WhatsApp</span>
        </button>

        <Link
          href={`/acompanhar-orcamento?code=${code}&print=true`}
          className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#283353] text-[#283353] hover:text-white font-bold py-4 px-5 rounded-xl border-2 border-[#283353] text-sm transition-all"
        >
          <FileText className="w-4 h-4" />
          <span>Baixar Proposta (PDF)</span>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 text-xs font-bold">
        <Link
          href="/produtos"
          className="inline-flex items-center gap-1.5 text-[#64748B] hover:text-[#283353] py-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao Catálogo</span>
        </Link>
        <span className="hidden sm:inline text-[#CBD5E1]">•</span>
        <Link
          href={`/acompanhar-orcamento?code=${code}`}
          className="inline-flex items-center gap-1.5 text-[#64748B] hover:text-[#283353] py-2 transition-colors"
        >
          <Search className="w-4 h-4" />
          <span>Acompanhar Orçamento</span>
        </Link>
      </div>
    </div>
  );
}

export default function QuoteSuccessPage() {
  return (
    <div className="py-16 sm:py-20 bg-white text-[#0F172A] min-h-screen flex items-center justify-center">
      <Suspense fallback={<div className="text-[#64748B] text-sm">Carregando...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
