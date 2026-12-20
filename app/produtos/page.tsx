'use client';

import React, { useEffect, useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { Search, Filter, Heart, RefreshCw } from 'lucide-react';
import { useFavorites } from '@/lib/favorites';

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  priceRange?: string | null;
  images: { imageUrl: string }[];
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedPurpose, setSelectedPurpose] = useState('Todos');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const { favoriteProducts } = useFavorites();

  const categories = [
    'Todos',
    'Camisetas',
    'Moletons',
    'Canecas',
    'Abadás',
    'Bandeiras',
    'Wind Banner',
    'Uniformes',
    'Outros',
  ];

  const purposes = [
    'Todos',
    'Eventos',
    'Empresas',
    'Festas',
    'Times',
    'Escolas',
    'Formaturas',
    'Igrejas',
    'Corporativo',
    'Uso pessoal',
  ];

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((prod) => {
    const matchesSearch =
      search === '' ||
      prod.name.toLowerCase().includes(search.toLowerCase()) ||
      prod.description.toLowerCase().includes(search.toLowerCase()) ||
      prod.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'Todos' ||
      prod.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesPurpose =
      selectedPurpose === 'Todos' ||
      prod.description.toLowerCase().includes(selectedPurpose.toLowerCase()) ||
      prod.category.toLowerCase().includes(selectedPurpose.toLowerCase());

    const matchesFav = !onlyFavorites || favoriteProducts.includes(prod.id);

    return matchesSearch && matchesCategory && matchesPurpose && matchesFav;
  });

  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
        {/* Page Banner Header */}
        <div className="bg-[#F4F5F7] border border-[#E5E7EB] rounded-[28px] p-7 sm:p-12 relative overflow-hidden">
          <div className="max-w-2xl space-y-3 relative z-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#283353]">
              CATÁLOGO COMPLETO
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Produtos{' '}
              <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
                Personalizados
              </span>
            </h1>
            <p className="text-[#64748B] text-base font-medium leading-relaxed">
              Explore nossa linha completa de vestuário, acessórios e produtos promocionais. Selecione o modelo desejado para configurar tamanhos e estampas.
            </p>
          </div>
        </div>

        {/* Search Bar & Filters Control Bar */}
        <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[24px] p-4 sm:p-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Pesquisar produtos (ex: camiseta algodão, moletom, caneca, abadá)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-[#E5E7EB] rounded-xl pl-12 pr-4 py-3.5 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#283353] transition-colors"
            />
          </div>

          <div className="space-y-3 pt-1">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-extrabold text-[#283353] uppercase tracking-wider shrink-0 mr-1">
                Categoria:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#283353] text-white shadow-xs'
                      : 'bg-white text-[#475569] hover:text-[#0F172A] border border-[#E5E7EB]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Purpose Filter & Favorites Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#E5E7EB]">
              <div className="flex items-center gap-2 overflow-x-auto">
                <span className="text-xs font-extrabold text-[#283353] uppercase tracking-wider shrink-0 mr-1">
                  Finalidade:
                </span>
                {purposes.slice(0, 6).map((purp) => (
                  <button
                    key={purp}
                    onClick={() => setSelectedPurpose(purp)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                      selectedPurpose === purp
                        ? 'bg-[#FFC300] text-[#0F172A]'
                        : 'bg-white text-[#64748B] hover:text-[#0F172A] border border-[#E5E7EB]'
                    }`}
                  >
                    {purp}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border transition-all ${
                  onlyFavorites
                    ? 'bg-[#EF4444] text-white border-[#EF4444] shadow-xs'
                    : 'bg-white text-[#475569] hover:text-[#EF4444] border-[#E5E7EB]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-white' : ''}`} />
                <span>Favoritos ({favoriteProducts.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="py-20 text-center space-y-4">
            <RefreshCw className="w-8 h-8 text-[#283353] animate-spin mx-auto" />
            <p className="text-[#64748B] text-sm font-medium">
              Carregando catálogo de produtos...
            </p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] space-y-4 max-w-md mx-auto p-6">
            <Filter className="w-12 h-12 text-[#94A3B8] mx-auto" />
            <h3 className="text-xl font-extrabold text-[#0F172A]">
              Nenhum produto encontrado
            </h3>
            <p className="text-xs text-[#64748B] font-medium">
              Tente alterar os termos da sua pesquisa ou ajustar os filtros selecionados.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('Todos');
                setSelectedPurpose('Todos');
                setOnlyFavorites(false);
              }}
              className="inline-flex items-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] text-xs font-extrabold px-5 py-2.5 rounded-xl"
            >
              Limpar Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6">
            {filteredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
