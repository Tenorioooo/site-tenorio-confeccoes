'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PrintCard, PrintData } from '@/components/PrintCard';
import { PrintCompareModal } from '@/components/PrintCompareModal';
import {
  Search,
  Filter,
  Scale,
  UploadCloud,
  Heart,
  RefreshCw,
} from 'lucide-react';
import { useFavorites } from '@/lib/favorites';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function StampsPage() {
  const router = useRouter();
  const [prints, setPrints] = useState<PrintData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Todos']);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [comparingPrints, setComparingPrints] = useState<PrintData[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const { favoritePrints } = useFavorites();
  const [categories, setCategories] = useState<string[]>(['Todos']);

  useEffect(() => {
    fetch('/api/prints/categories')
      .then((r) => r.json())
      .then((data) => {
        if (data.categories && data.categories.length > 0) {
          setCategories(['Todos', ...data.categories]);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    async function fetchPrints() {
      setLoading(true);
      try {
        const res = await fetch('/api/prints');
        if (res.ok) {
          const data = await res.json();
          setPrints(data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchPrints();
  }, []);

  const filteredPrints = prints.filter((pr) => {
    const matchesSearch =
      search === '' ||
      pr.code.toLowerCase().includes(search.toLowerCase()) ||
      pr.name.toLowerCase().includes(search.toLowerCase()) ||
      pr.tags.toLowerCase().includes(search.toLowerCase()) ||
      (pr.categories?.some((c: any) =>
        c.category.name.toLowerCase().includes(search.toLowerCase())
      ) ??
        false);

    const matchesCategory =
      selectedCategories.includes('Todos') ||
      (pr.categories?.some((c: any) =>
        selectedCategories.includes(c.category.name)
      ) ??
        false);

    const matchesFav = !onlyFavorites || favoritePrints.includes(pr.code);

    return matchesSearch && matchesCategory && matchesFav;
  });

  const handleCompareToggle = (print: PrintData) => {
    if (comparingPrints.some((p) => p.id === print.id)) {
      setComparingPrints((prev) => prev.filter((p) => p.id !== print.id));
    } else {
      if (comparingPrints.length >= 4) {
        toast.error('Você pode comparar no máximo 4 estampas simultaneamente.');
        return;
      }
      setComparingPrints((prev) => [...prev, print]);
    }
  };

  const handleSelectPrintForQuote = (print: PrintData) => {
    toast.success(
      `Estampa ${print.code} (${print.name}) selecionada! Redirecionando para catálogo...`
    );
    router.push(`/produtos?printCode=${print.code}`);
  };

  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
        {/* Banner Header */}
        <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[28px] p-7 sm:p-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
              CATÁLOGO DE ESTAMPAS &amp; MODELOS
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Catálogo de{' '}
              <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
                Estampas
              </span>
            </h1>
            <p className="text-[#64748B] text-base font-medium leading-relaxed">
              Explore nossos modelos exclusivos com identificação por códigos (ex: EST-001). Escolha a estampa perfeita para camisetas, moletons, canecas ou abadás.
            </p>
          </div>
        </div>

        {/* Custom Art Callout Banner */}
        <div className="bg-[#FFFBEB] border-2 border-dashed border-[#FFC300] rounded-[24px] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl font-extrabold text-[#0F172A] flex items-center justify-center md:justify-start gap-2">
              <UploadCloud className="w-6 h-6 text-[#283353]" />
              <span>Não encontrou a estampa que procura?</span>
            </h3>
            <p className="text-sm font-medium text-[#64748B]">
              Envie sua própria arte ou logotipo e nossa equipe avalia a produção imediata.
            </p>
          </div>

          <Link
            href="/orcamento?customArt=true"
            className="shrink-0 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold px-6 py-3.5 rounded-xl shadow-xs transition-all hover:-translate-y-0.5 text-sm"
          >
            Enviar Minha Arte
          </Link>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[24px] p-4 sm:p-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Pesquisar por código (ex: EST-001), nome, tag ou categoria..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-[#E5E7EB] rounded-xl pl-12 pr-4 py-3.5 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#283353] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-extrabold text-[#283353] uppercase tracking-wider shrink-0 mr-1">
                Categoria:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() =>
                    setSelectedCategories((prev) => {
                      if (prev.includes(cat)) {
                        return prev.filter((c) => c !== cat);
                      }
                      if (cat === 'Todos') return ['Todos'];
                      const filtered = prev.filter((c) => c !== 'Todos');
                      if (filtered.includes(cat)) {
                        const next = filtered.filter((c) => c !== cat);
                        return next.length === 0 ? ['Todos'] : next;
                      }
                      return [...filtered, cat];
                    })
                  }
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                    selectedCategories.includes(cat)
                      ? 'bg-[#283353] text-white shadow-xs'
                      : 'bg-white text-[#475569] hover:text-[#0F172A] border border-[#E5E7EB]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border transition-all ${
                  onlyFavorites
                    ? 'bg-[#EF4444] text-white border-[#EF4444]'
                    : 'bg-white text-[#475569] hover:text-[#EF4444] border-[#E5E7EB]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-white' : ''}`} />
                <span>Favoritas ({favoritePrints.length})</span>
              </button>

              {comparingPrints.length > 0 && (
                <button
                  onClick={() => setIsCompareModalOpen(true)}
                  className="flex items-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] text-xs font-extrabold px-4 py-2 rounded-full shadow-xs transition-all"
                >
                  <Scale className="w-4 h-4" />
                  <span>Comparar ({comparingPrints.length})</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Print Cards Grid */}
        {loading ? (
          <div className="py-20 text-center space-y-4">
            <RefreshCw className="w-8 h-8 text-[#283353] animate-spin mx-auto" />
            <p className="text-[#64748B] text-sm font-medium">
              Carregando estampas do catálogo...
            </p>
          </div>
        ) : filteredPrints.length === 0 ? (
          <div className="py-16 text-center bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] space-y-4 max-w-md mx-auto p-6">
            <Filter className="w-12 h-12 text-[#94A3B8] mx-auto" />
            <h3 className="text-xl font-extrabold text-[#0F172A]">
              Nenhuma estampa encontrada
            </h3>
            <p className="text-xs text-[#64748B] font-medium">
              Tente alterar os termos da sua pesquisa ou selecione outra categoria.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategories(['Todos']);
                setOnlyFavorites(false);
              }}
              className="inline-flex items-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] text-xs font-extrabold px-5 py-2.5 rounded-xl"
            >
              Limpar Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6">
            {filteredPrints.map((pr) => {
              const isComparing = comparingPrints.some((p) => p.id === pr.id);

              return (
                <PrintCard
                  key={pr.id}
                  print={pr}
                  onSelect={handleSelectPrintForQuote}
                  onCompareToggle={handleCompareToggle}
                  isComparing={isComparing}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Compare Modal */}
      {isCompareModalOpen && (
        <PrintCompareModal
          prints={comparingPrints}
          onClose={() => setIsCompareModalOpen(false)}
          onSelectPrint={(p) => {
            setIsCompareModalOpen(false);
            handleSelectPrintForQuote(p);
          }}
        />
      )}
    </div>
  );
}
