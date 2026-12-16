'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Check,
  CheckCircle2,
  Star,
  Plus,
  X,
  Palette,
  MessageCircle,
  Truck,
  ShieldCheck,
  Award,
  Users,
  ChevronDown,
  ZoomIn,
  BadgeCheck,
  Heart,
  Shirt,
} from 'lucide-react';
import { ComboData, DEFAULT_COMBOS } from '@/lib/terceiraoData';

export interface TerceiraoPrintItem {
  id: string;
  code: string;
  name: string;
  imageUrl: string;
  featured: boolean;
  categories: string[];
}

export interface TerceiraoTestimonialItem {
  id: string;
  name: string;
  city: string;
  text: string;
  rating: number;
  image?: string | null;
}

interface TerceiraoClientProps {
  initialCombos?: ComboData[];
  initialPrints?: TerceiraoPrintItem[];
  initialTestimonials?: TerceiraoTestimonialItem[];
  logoUrl?: string;
  whatsappNumber?: string;
}

const FALLBACK_TESTIMONIALS: TerceiraoTestimonialItem[] = [
  {
    id: 'fallback-1',
    name: 'Mariana Souza',
    city: 'Comissão do 3º Ano • Andradina - SP',
    text: 'O moletom e as camisetas ficaram perfeitos! O tecido é super confortável, não dá calor nem pinica, e o fato de vir tudo etiquetado com o nome de cada aluno salvou a nossa comissão.',
    rating: 5,
  },
  {
    id: 'fallback-2',
    name: 'Lucas Ferreira',
    city: 'Terceirão • Três Lagoas - MS',
    text: 'A gente ainda não tinha ideia fechada da arte e a equipe de designers criou tudo do zero até a sala aprovar no grupo. Entregaram antes do prazo do nosso trote!',
    rating: 5,
  },
  {
    id: 'fallback-3',
    name: 'Beatriz Almeida',
    city: 'Formandos • Araçatuba - SP',
    text: 'Fechamos o Combo Gold com camiseta, moletom, caneca e bandeirão. A qualidade da estampa DTF é absurda, já lavamos várias vezes e continua novinha.',
    rating: 5,
  },
];

const FAQS = [
  {
    q: 'Qual é a quantidade mínima de peças para pedido de Terceirão?',
    a: 'A partir de 15 alunos já liberamos condições especiais de turma para camisetas, moletons e kits completos. Quanto maior o número de formandos aderindo, maior o desconto progressivo.',
  },
  {
    q: 'Cada aluno pode ter seu próprio nome e número nas peças?',
    a: 'Sim! A personalização individual (nome, apelido e número nas costas ou manga) é um dos nossos maiores diferenciais. Além disso, entregamos cada peça dobrada, ensacada e etiquetada com o nome do aluno.',
  },
  {
    q: 'E se a nossa turma ainda não tiver a arte ou o mascote pronto?',
    a: 'Não precisa se preocupar! Nossa equipe de designers desenvolve a arte do zero sem custo adicional, a partir das referências da sala, e envia a amostra virtual 3D para vocês aprovarem no grupo do WhatsApp.',
  },
  {
    q: 'Quais tecidos e técnicas de estamparia vocês utilizam?',
    a: 'Trabalhamos com Algodão 100% Penteado 30.1, Dry-Fit Tech UV e Moletom 3 Cabos Flanelado 320g/m² (super encorpado e quentinho). Nas estampas, usamos DTF Têxtil Ultra HD, Silk Screen, Sublimação Total e Bordado.',
  },
  {
    q: 'Todos os modelos de camiseta podem ser feitos no moletom também?',
    a: 'Sim! Qualquer modelo do nosso catálogo de estampas — ou arte exclusiva criada para a sua turma — pode ser aplicado em camisetas, moletons canguru, jaquetas college, canecas e bandeirões.',
  },
  {
    q: 'Como fazemos para acertar os tamanhos de todo mundo da sala?',
    a: 'Enviamos uma planilha prática junto com o nosso guia de medidas (do PP ao XGG e tamanhos especiais). Cada aluno mede uma peça que já gosta de usar e escolhe o tamanho com segurança.',
  },
  {
    q: 'Quais são as formas de pagamento para comissões de formatura?',
    a: 'Temos condições pensadas para facilitar a organização da turma: entrada para iniciar a produção e saldo programado até a entrega, com opções de PIX, transferência ou cartão de crédito.',
  },
  {
    q: 'Qual é o prazo de produção e vocês entregam em todo o Brasil?',
    a: 'Nosso prazo médio é de 15 a 30 dias úteis após a aprovação final da arte e da lista de tamanhos. Atendemos Andradina e região com retirada/entrega local e enviamos com segurança para todo o Brasil.',
  },
];

const PILLARS = [
  {
    icon: Award,
    title: 'Materiais de Alta Qualidade',
    description:
      'Algodão 30.1 penteado, moletom 320g 3 cabos e estampa DTF HD que não descasca nem desbota.',
  },
  {
    icon: Palette,
    title: 'Arte & Prévia 3D Gratuitas',
    description:
      'Escolha um modelo ou crie do zero com nossos designers. Aprovação visual 3D antes de produzir.',
  },
  {
    icon: Users,
    title: 'Peças Etiquetadas por Aluno',
    description:
      'Entregamos tudo separado, ensacado e identificado com o nome e tamanho de cada formando.',
  },
  {
    icon: Truck,
    title: 'Entrega Pontual Garantida',
    description:
      'Prazo alinhado com o trote e a foto oficial da turma, com envio seguro para todo o Brasil.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function TerceiraoClient({
  initialCombos,
  initialPrints = [],
  initialTestimonials = [],
  logoUrl = '/logo/LOGO2 - TENÓRIO CONFECÇÕES.png',
  whatsappNumber = '5518991795656',
}: TerceiraoClientProps) {
  const allCombos = initialCombos && initialCombos.length > 0 ? initialCombos : DEFAULT_COMBOS;
  const combos = useMemo(() => allCombos.filter((c) => c.active !== false), [allCombos]);

  const testimonials =
    initialTestimonials.length > 0 ? initialTestimonials : FALLBACK_TESTIMONIALS;

  const avgRating = useMemo(() => {
    if (testimonials.length === 0) return '5.0';
    const sum = testimonials.reduce((acc, t) => acc + (t.rating || 5), 0);
    return (sum / testimonials.length).toFixed(1);
  }, [testimonials]);

  const printCategories = useMemo(() => {
    const set = new Set<string>();
    initialPrints.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [initialPrints]);

  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [visiblePrintsCount, setVisiblePrintsCount] = useState<number>(12);
  const [selectedPrint, setSelectedPrint] = useState<TerceiraoPrintItem | null>(null);
  const [expandedComboId, setExpandedComboId] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; alt: string } | null>(null);
  const [visibleTestimonialsCount, setVisibleTestimonialsCount] = useState<number>(6);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredPrints = useMemo(() => {
    if (selectedCategory === 'Todos') return initialPrints;
    return initialPrints.filter((p) => p.categories.includes(selectedCategory));
  }, [initialPrints, selectedCategory]);

  const visiblePrints = filteredPrints.slice(0, visiblePrintsCount);
  const hasMorePrints = visiblePrintsCount < filteredPrints.length;

  const visibleTestimonials = testimonials.slice(0, visibleTestimonialsCount);
  const hasMoreTestimonials = visibleTestimonialsCount < testimonials.length;

  const buildWhatsAppUrl = (message: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white text-[#0F172A] min-h-screen selection:bg-[#FFC300] selection:text-[#0F172A] overflow-x-clip">
      {/* ================= LIGHTBOX DE FOTO ================= */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl p-2 sm:p-3"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#0F172A]/80 hover:bg-[#0F172A] text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full h-[65vh] sm:h-[75vh] rounded-2xl overflow-hidden bg-[#F4F5F7]">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MODAL DE ESTAMPA ================= */}
      <AnimatePresence>
        {selectedPrint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPrint(null)}
            className="fixed inset-0 z-50 bg-[#0F172A]/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-[28px] overflow-hidden shadow-2xl border border-[#E5E7EB]"
            >
              <button
                onClick={() => setSelectedPrint(null)}
                aria-label="Fechar modelo"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#F4F5F7] hover:bg-[#E5E7EB] text-[#0F172A] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-6 bg-[#F8F9FA] p-6 flex items-center justify-center">
                  <div className="relative w-full aspect-square">
                    <Image
                      src={selectedPrint.imageUrl}
                      alt={`${selectedPrint.code} - ${selectedPrint.name}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 100vw, 320px"
                    />
                  </div>
                </div>

                <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFC300] text-[#0F172A] text-xs font-extrabold tracking-wide">
                        {selectedPrint.code}
                      </span>
                      {selectedPrint.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F4F5F7] text-[#475569] text-xs font-semibold"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-tight">
                      {selectedPrint.name}
                    </h3>

                    <p className="text-sm text-[#64748B] leading-relaxed">
                      Personalizamos este modelo com as cores da sua escola, nome da turma, ano de formatura e nomes individuais. Pode ser feito em camiseta, moletom ou kit completo!
                    </p>

                    <ul className="space-y-1.5 pt-1 text-xs font-medium text-[#334155]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#283353] shrink-0" />
                        Adaptação da arte e prévia 3D grátis
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#283353] shrink-0" />
                        Disponível em Camiseta, Moletom e Combo
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#283353] shrink-0" />
                        Nome e número individual por formando
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        `Olá Tenório Confecções! Gostei do modelo *${selectedPrint.code} (${selectedPrint.name})* na página de Terceirão e quero personalizar para a minha turma!`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Personalizar este modelo</span>
                    </a>
                    <button
                      onClick={() => setSelectedPrint(null)}
                      className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F5F7] transition-colors"
                    >
                      Continuar vendo o catálogo
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= SEÇÃO 1: HERO EDITORIAL ================= */}
      <section className="relative bg-white pt-6 pb-16 sm:pt-8 sm:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Topo mínimo sem menu (foco total em conversão) */}
          <div className="flex items-center justify-between gap-4 mb-10 sm:mb-14">
            <Link
              href="/"
              className="inline-flex items-center gap-3 group"
              title="Tenório Confecções"
            >
              <div className="relative h-11 sm:h-12 w-36 sm:w-44">
                <Image
                  src={logoUrl}
                  alt="Tenório Confecções"
                  fill
                  className="object-contain object-left"
                  priority
                  sizes="180px"
                />
              </div>
            </Link>

            <a
              href={buildWhatsAppUrl(
                'Olá Tenório Confecções! Sou da comissão do Terceirão e gostaria de fazer um orçamento para a minha turma.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 text-xs font-bold text-[#283353] bg-[#F4F5F7] hover:bg-[#E5E7EB] px-4 py-2.5 rounded-full transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#25D366]" />
              <span>Atendimento Online • Todo o Brasil</span>
            </a>
          </div>

          {/* Grid Hero 2 colunas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Coluna Esquerda */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6 text-center lg:text-left"
            >
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.24em] text-[#283353]">
                CAMISETA &amp; KITS DE FORMANDOS TERCEIRÃO
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                O uniforme que vai marcar o seu{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#283353]">terceirão!</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 bottom-1 sm:bottom-1.5 w-full h-3 sm:h-3.5 bg-[#FFC300] -z-0 rounded-sm"
                  />
                </span>
              </h1>

              <p className="text-base sm:text-[17px] font-medium text-[#64748B] leading-[1.65] max-w-xl mx-auto lg:mx-0">
                Transformamos as ideias da sua turma em camisetas, moletons e kits exclusivos com
                qualidade premium, arte gratuita e pontualidade para celebrar o seu último ano escolar.
              </p>

              {/* CTAs principais */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Olá Tenório Confecções! Sou da comissão do Terceirão e gostaria de fazer um orçamento para a minha turma!'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-bold text-[16px] px-9 py-4 rounded-xl transition-all duration-300 shadow-[0_10px_25px_-10px_rgba(255,195,0,0.8)] hover:-translate-y-0.5"
                >
                  <span>Fale Conosco</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => scrollToSection(initialPrints.length > 0 ? 'modelos' : 'combos')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#283353] text-[#283353] hover:text-white font-bold text-[16px] px-9 py-4 rounded-xl border-2 border-[#283353] transition-all duration-300"
                >
                  <span>{initialPrints.length > 0 ? 'Ver Modelos' : 'Ver Combos'}</span>
                </button>
              </div>

              {/* Selos rápidos de confiança */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-3 text-xs sm:text-[13px] font-semibold text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#283353] stroke-[3]" />
                  Arte e prévia 3D grátis
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#283353] stroke-[3]" />
                  Nomes individuais
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#283353] stroke-[3]" />
                  Envio para todo o Brasil
                </span>
              </div>
            </motion.div>

            {/* Coluna Direita — Composição Pop-Editorial com Moldura & Stickers */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6 relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[520px] pt-4 pb-6 px-3 sm:px-5">
                {/* Moldura amarela inclinada de fundo (assinatura editorial jovem) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-6 bottom-4 bg-[#FFC300] rounded-[32px] border-2 border-[#283353] rotate-2"
                />

                {/* Sparkle SVG decorativo topo-esquerdo */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="hidden sm:block absolute -top-1 left-0 w-9 h-9 text-[#283353] z-20"
                  fill="currentColor"
                >
                  <path d="M18 0C19.5 11.5 24.5 16.5 36 18C24.5 19.5 19.5 24.5 18 36C16.5 24.5 11.5 19.5 0 18C11.5 16.5 16.5 11.5 18 0Z" />
                </svg>

                {/* Card principal da foto */}
                <div
                  onClick={() =>
                    setSelectedPhoto({
                      src: '/images/terceirao/hero-students.jpg',
                      alt: 'Turma de Terceirão com uniformes personalizados Tenório Confecções',
                    })
                  }
                  className="relative z-10 rounded-[28px] overflow-hidden border-[3px] border-[#283353] bg-white shadow-[0_24px_50px_-20px_rgba(40,51,83,0.35)] cursor-pointer group"
                >
                  <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full">
                    <Image
                      src="/images/terceirao/hero-students.jpg"
                      alt="Turma de Terceirão vestindo kits personalizados da Tenório Confecções"
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      priority
                      sizes="(max-width: 1024px) 100vw, 520px"
                    />
                  </div>
                </div>

                {/* Sticker estilo adesivo jovem (canto superior direito) */}
                <div className="absolute top-0 right-0 sm:-right-2 z-20 -rotate-6 bg-[#FFC300] text-[#0F172A] border-2 border-[#283353] rounded-full px-4 py-2 shadow-md">
                  <span className="block text-[11px] sm:text-xs font-extrabold tracking-widest uppercase">
                    TERCEIRÃO • 2026
                  </span>
                </div>

                {/* Selo flutuante de prova social (canto inferior esquerdo) */}
                <div className="absolute bottom-1 left-0 sm:-left-3 z-20 bg-white border-2 border-[#283353] rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#283353] text-[#FFC300] flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 fill-[#FFC300]" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#0F172A] leading-none">
                      {avgRating} de 5.0
                    </div>
                    <div className="text-[11px] font-semibold text-[#64748B] mt-0.5">
                      +150 turmas vestidas
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= SEÇÃO 2: POR QUE ESCOLHER A TENÓRIO ================= */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#F4F5F7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Por que escolher a Tenório?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeUp}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="text-center flex flex-col items-center px-3"
                >
                  <div className="w-16 h-16 rounded-full bg-white border border-[#E5E7EB] shadow-[0_10px_28px_-12px_rgba(40,51,83,0.35)] flex items-center justify-center mb-5 relative">
                    <div className="w-11 h-11 rounded-full bg-[#FFC300]/20 flex items-center justify-center text-[#283353]">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  <h3 className="text-[18px] font-bold text-[#0F172A] leading-snug mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] font-medium text-[#64748B] leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SEÇÃO 3: VITRINE DE ESTAMPAS / MODELOS ================= */}
      <section id="modelos" className="py-16 sm:py-24 bg-white scroll-mt-6">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Escolha &amp; <span className="text-[#FFC300]">Personalize</span>
            </h2>
            <p className="text-base sm:text-[17px] font-medium text-[#64748B]">
              Todos os modelos podem ser personalizados com as cores, mascote e ideias da sua turma.
            </p>
          </div>

          {/* Filtros de categoria (quando existem categorias no painel) */}
          {printCategories.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {['Todos', ...printCategories].map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVisiblePrintsCount(12);
                    }}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${isActive
                        ? 'bg-[#283353] text-white shadow-sm'
                        : 'bg-[#F4F5F7] text-[#475569] hover:bg-[#E5E7EB] hover:text-[#0F172A]'
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          {/* Grade 4 colunas limpa estilo streetwear */}
          {visiblePrints.length > 0 ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {visiblePrints.map((print) => (
                  <button
                    key={print.id}
                    type="button"
                    onClick={() => setSelectedPrint(print)}
                    className="group text-left bg-white border-2 border-[#EEEEEE] hover:border-[#283353]/30 rounded-[24px] p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(40,51,83,0.22)] relative flex flex-col"
                  >
                    {print.featured && (
                      <span className="absolute top-3 right-3 z-10 bg-[#FFC300] text-[#0F172A] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                        Destaque
                      </span>
                    )}

                    <div className="relative aspect-square w-full rounded-2xl bg-[#FAFAFA] overflow-hidden mb-3">
                      <Image
                        src={print.imageUrl}
                        alt={`${print.code} - ${print.name}`}
                        fill
                        className="object-contain p-2.5 group-hover:scale-105 group-hover:opacity-95 transition-all duration-300"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                    </div>

                    <div className="text-center px-1 pt-0.5 space-y-0.5">
                      <div className="text-sm sm:text-[15px] font-extrabold text-[#0F172A] tracking-wide">
                        {print.code}
                      </div>
                      <div className="text-xs font-medium text-[#64748B] line-clamp-1">
                        {print.name}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Botão Ver Mais */}
              {hasMorePrints && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisiblePrintsCount((prev) => prev + 12)}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white font-bold text-sm sm:text-[16px] px-10 py-3.5 rounded-xl border-2 border-[#0F172A] transition-all duration-300"
                  >
                    <span>Ver Mais</span>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-[#F8F9FA] border-2 border-dashed border-[#E2E8F0] rounded-[28px] p-10 text-center max-w-2xl mx-auto">
              <Shirt className="w-10 h-10 text-[#283353] mx-auto mb-3" />
              <p className="text-base font-bold text-[#0F172A]">
                Catálogo exclusivo sob medida para sua turma
              </p>
              <p className="text-sm text-[#64748B] mt-1">
                Chame nossa equipe no WhatsApp para receber modelos prontos ou criar uma estampa inédita.
              </p>
            </div>
          )}

          {/* Bloco de resgate "Criamos a arte do zero" */}
          <div className="mt-12 sm:mt-14 text-center space-y-4">
            <p className="text-base sm:text-[17px] font-semibold text-[#475569]">
              Não encontrou o modelo desejado?{' '}
              <span className="text-[#0F172A] font-bold">
                Criamos a arte do zero pra sua turma!
              </span>
            </p>
            <a
              href={buildWhatsAppUrl(
                'Olá Tenório Confecções! Queremos criar uma arte exclusiva do zero para o nosso Terceirão!'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-bold text-[16px] px-9 py-4 rounded-xl transition-all duration-300 shadow-sm hover:-translate-y-0.5"
            >
              <span>Fale Conosco</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= SEÇÃO 4: COMBOS & KITS COMPLETOS ================= */}
      <section id="combos" className="py-16 sm:py-24 bg-[#F4F5F7] scroll-mt-6">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Cabeçalho da seção */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#283353]">
                KITS COMPLETOS PARA FORMANDOS
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0F172A] tracking-tight leading-[1.1]">
                Tudo fica melhor{' '}
                <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
                  completo!
                </span>
              </h2>
              <p className="text-base sm:text-[17px] font-medium text-[#64748B] leading-relaxed">
                Além das camisetas, todos os modelos do catálogo podem ser feitos em moletom
                flanelado 320g, jaqueta college, caneca com tirante e bandeirão oficial.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                'Olá Tenório Confecções! Quero montar um kit personalizado para a nossa turma do Terceirão.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start lg:self-auto inline-flex items-center gap-2 bg-white hover:bg-[#283353] text-[#283353] hover:text-white font-bold text-sm px-6 py-3.5 rounded-xl border-2 border-[#283353] transition-all duration-300 shrink-0"
            >
              <span>Montar kit sob medida</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Cards de Combos limpos e escaneáveis (editáveis pelo /admin/terceirao) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {combos.map((combo) => {
              const isExpanded = expandedComboId === combo.id;
              return (
                <div
                  key={combo.id}
                  className={`bg-white rounded-[28px] overflow-hidden transition-all duration-300 flex flex-col justify-between ${combo.popular
                      ? 'border-2 border-[#FFC300] shadow-[0_20px_50px_-20px_rgba(40,51,83,0.22)] ring-1 ring-[#FFC300]/40'
                      : 'border border-[#E5E7EB] shadow-[0_12px_32px_-18px_rgba(40,51,83,0.16)] hover:shadow-[0_18px_40px_-18px_rgba(40,51,83,0.24)]'
                    }`}
                >
                  <div>
                    {/* Imagem do combo */}
                    <div
                      onClick={() =>
                        setSelectedPhoto({ src: combo.image, alt: combo.title })
                      }
                      className="relative aspect-[16/10] w-full bg-[#E5E7EB] overflow-hidden cursor-pointer group"
                    >
                      <Image
                        src={combo.image}
                        alt={combo.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 600px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent" />

                      {/* Badges no topo */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-[#283353] text-xs font-extrabold shadow-sm">
                          {combo.tag}
                        </span>
                        {combo.popular && (
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FFC300] text-[#0F172A] text-xs font-extrabold shadow-sm">
                            <Star className="w-3.5 h-3.5 fill-[#0F172A]" />
                            Mais Escolhido
                          </span>
                        )}
                      </div>

                      {/* Ícone ampliar */}
                      <div className="absolute bottom-3 right-3 bg-white/90 text-[#0F172A] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Ampliar</span>
                      </div>
                    </div>

                    {/* Conteúdo principal do combo */}
                    <div className="p-6 sm:p-7 space-y-5">
                      <div className="space-y-1.5">
                        <h3 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                          {combo.title}
                        </h3>
                        <p className="text-xs font-bold text-[#283353]">
                          {combo.priceEstimate}
                        </p>
                        <p className="text-sm text-[#64748B] leading-relaxed pt-1">
                          {combo.shortDesc}
                        </p>
                      </div>

                      {/* Lista enxuta de itens inclusos */}
                      <ul className="space-y-2">
                        {combo.itemsList.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#334155]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#FFC300]/25 text-[#283353] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Botão expansível para ficha técnica e detalhes */}
                      {(combo.materials.length > 0 || combo.bonuses.length > 0) && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedComboId(isExpanded ? null : combo.id)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#283353] hover:text-[#0F172A] transition-colors"
                          >
                            <span>
                              {isExpanded
                                ? 'Ocultar ficha técnica e bônus'
                                : 'Ver ficha técnica e bônus inclusos'}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''
                                }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-4 pt-4 border-t border-[#EEEEEE] space-y-4">
                                  {combo.materials.length > 0 && (
                                    <div className="space-y-2">
                                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                                        Ficha Técnica
                                      </p>
                                      <div className="bg-[#F8F9FA] rounded-xl p-3.5 space-y-2">
                                        {combo.materials.map((m, idx) => (
                                          <div
                                            key={idx}
                                            className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-xs border-b border-[#EEEEEE] last:border-b-0 pb-1.5 last:pb-0"
                                          >
                                            <span className="text-[#64748B] font-medium">
                                              {m.label}
                                            </span>
                                            <span className="text-[#0F172A] font-bold">
                                              {m.value}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {combo.bonuses.length > 0 && (
                                    <div className="space-y-2">
                                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                                        Bônus da Comissão
                                      </p>
                                      <ul className="space-y-1.5">
                                        {combo.bonuses.map((bonus, idx) => (
                                          <li
                                            key={idx}
                                            className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                                          >
                                            <Sparkles className="w-3.5 h-3.5 text-[#EAB308] shrink-0 mt-0.5" />
                                            <span>{bonus}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* CTA do card */}
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
                    <a
                      href={buildWhatsAppUrl(combo.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2.5 font-bold text-[15px] px-6 py-4 rounded-xl transition-all duration-300 ${combo.popular
                          ? 'bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] shadow-sm'
                          : 'bg-[#283353] hover:bg-[#1C253D] text-white'
                        }`}
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Cotar {combo.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SEÇÃO 5: AVALIAÇÕES REAIS ================= */}
      <section id="avaliacoes" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0F172A] tracking-tight leading-tight inline-flex items-center justify-center gap-3 flex-wrap">
              <span>Nossas Avaliações</span>
              <Heart className="w-8 h-8 sm:w-9 sm:h-9 text-[#EF4444] fill-[#EF4444]" />
            </h2>

            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-sm font-bold">
                <Star className="w-4 h-4 fill-[#FFC300] text-[#FFC300]" />
                <span>Avaliação {avgRating} de 5</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTestimonials.map((item) => {
              const initials = item.name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('')
                .toUpperCase();

              return (
                <div
                  key={item.id}
                  className="bg-[#FAFAFA] border border-[#EEEEEE] rounded-[22px] p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-300"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.image ? (
                          <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[#E5E7EB]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                              sizes="44px"
                            />
                          </div>
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-[#283353] text-white font-bold text-sm flex items-center justify-center shrink-0">
                            {initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold text-[#0F172A] truncate">
                              {item.name}
                            </p>
                            <BadgeCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                          </div>
                          <p className="text-xs font-medium text-[#64748B] truncate">
                            {item.city}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Estrelas */}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#FFC300] text-[#FFC300]"
                        />
                      ))}
                    </div>

                    <p className="text-sm text-[#334155] leading-relaxed font-medium">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {hasMoreTestimonials && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleTestimonialsCount((prev) => prev + 6)}
                className="inline-flex items-center justify-center bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white font-bold text-sm px-8 py-3 rounded-xl border-2 border-[#0F172A] transition-all duration-300"
              >
                Carregar mais avaliações
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================= SEÇÃO 6: FAQ EM MOLDURA AMARELA + CTA FINAL ================= */}
      <section id="faq" className="bg-[#FFC300] py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-[30px] shadow-[0_24px_60px_-20px_rgba(40,51,83,0.28)] p-6 sm:p-12 lg:p-14">
            <div className="text-center space-y-2 mb-8 sm:mb-10">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight">
                Perguntas Frequentes
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#64748B]">
                Tudo o que a comissão precisa saber antes de fechar o pedido da turma.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#F4F5F7] overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-[16px] text-[#0F172A] hover:text-[#283353] transition-colors"
                    >
                      <span>{faq.q}</span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen
                            ? 'bg-[#283353] text-white rotate-45'
                            : 'bg-white text-[#0F172A]'
                          }`}
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#475569] leading-relaxed font-medium">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* CTA Final Verde WhatsApp */}
            <div className="mt-10 sm:mt-12 text-center space-y-3">
              <p className="text-sm font-semibold text-[#64748B]">
                Ficou com alguma dúvida ou já quer receber a amostra 3D da sua sala?
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Olá Tenório Confecções! Vi a página de Terceirão e quero solicitar um orçamento e amostra 3D para a minha turma!'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-[16px] px-10 py-4 rounded-xl shadow-[0_12px_28px_-10px_rgba(37,211,102,0.75)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Fale Conosco</span>
              </a>
            </div>
          </div>

          {/* Rodapé minimalista fora do card branco */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-[#0F172A]/80 px-2">
            <span>
              © {new Date().getFullYear()} Tenório Confecções • Andradina - SP • Envio para todo o Brasil
            </span>
            <Link
              href="/"
              className="underline decoration-[#0F172A]/40 hover:decoration-[#0F172A] transition-colors"
            >
              Acessar site completo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
