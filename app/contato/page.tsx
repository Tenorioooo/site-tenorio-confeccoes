'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [settings, setSettings] = useState({
    whatsapp_number: '+55 18 99179-5656',
    email: 'tenorioconfeccoes.of@gmail.com',
    address: 'Andradina - SP | Atendemos todo o Brasil',
    business_hours: 'Segunda a Sexta: 09h às 17h',
  });

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setSettings((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {});
  }, []);

  const rawWa = (settings.whatsapp_number || '5518991795656').replace(/\D/g, '');
  const waNumber = rawWa.startsWith('55') ? rawWa : `55${rawWa}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !whatsapp || !message) {
      toast.error('Preencha os campos obrigatórios.');
      return;
    }

    const text = `*CONTATO PELO SITE — TENÓRIO CONFECÇÕES*\n• Nome: ${name}\n• WhatsApp: ${whatsapp}\n• Assunto: ${subject || 'Dúvida Geral'}\n• Mensagem: ${message}`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
    toast.success('Mensagem encaminhada para o WhatsApp!');
  };

  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
            CANAL DE ATENDIMENTO
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Fale com a{' '}
            <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
              Tenório Confecções
            </span>
          </h1>
          <p className="text-[#64748B] text-base font-medium">
            Estamos prontos para atender você, tirar dúvidas e auxiliar na escolha do seu produto personalizado.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5">
            <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[28px] p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-extrabold text-[#0F172A] border-b border-[#E5E7EB] pb-4">
                Informações de Contato
              </h3>

              <div className="space-y-3.5 text-sm">
                <a
                  href={`https://wa.me/${waNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E5E7EB] hover:border-[#25D366] transition-all group"
                >
                  <div className="p-3 bg-[#ECFDF5] text-[#16A34A] rounded-xl group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#64748B] font-semibold block">
                      WhatsApp Comercial
                    </span>
                    <span className="font-extrabold text-[#0F172A] group-hover:text-[#16A34A] transition-colors">
                      {settings.whatsapp_number || '+55 18 99179-5656'}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${settings.email || 'tenorioconfeccoes.of@gmail.com'}`}
                  className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E5E7EB] hover:border-[#283353] transition-all group"
                >
                  <div className="p-3 bg-[#FFC300]/25 text-[#283353] rounded-xl group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#64748B] font-semibold block">
                      E-mail Direto
                    </span>
                    <span className="font-extrabold text-[#0F172A] break-all">
                      {settings.email || 'tenorioconfeccoes.of@gmail.com'}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E5E7EB]">
                  <div className="p-3 bg-[#FFC300]/25 text-[#283353] rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#64748B] font-semibold block">
                      Localização
                    </span>
                    <span className="font-extrabold text-[#0F172A]">
                      {settings.address || 'Andradina - SP | Atendemos todo o Brasil'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E5E7EB]">
                  <div className="p-3 bg-[#FFC300]/25 text-[#283353] rounded-xl">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#64748B] font-semibold block">
                      Horário de Funcionamento
                    </span>
                    <span className="font-extrabold text-[#0F172A]">
                      {settings.business_hours || 'Segunda a Sexta: 09h às 17h'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-extrabold text-[#0F172A] border-b border-[#E5E7EB] pb-4">
              Envie uma Mensagem
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[#283353] font-extrabold block">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#283353] font-extrabold block">
                    WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="(18) 99179-5656"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[#283353] font-extrabold block">E-mail</label>
                  <input
                    type="email"
                    placeholder="seuemail@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#283353] font-extrabold block">Assunto</label>
                  <input
                    type="text"
                    placeholder="Ex: Dúvida sobre tecido, Orçamento..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3.5 text-sm text-[#0F172A] focus:border-[#283353] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[#283353] font-extrabold block">
                  Mensagem *
                </label>
                <textarea
                  required
                  placeholder="Escreva sua dúvida ou mensagem..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3.5 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#283353] focus:outline-none h-32 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-extrabold py-4 rounded-xl shadow-sm transition-all text-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Enviar Mensagem via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
