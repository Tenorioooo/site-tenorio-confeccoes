'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useFavorites } from '@/lib/favorites';
import { useQuoteCart } from '@/lib/cart';
import { Heart, Plus, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { trackEvent } from '@/lib/analytics';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    category: string;
    description: string;
    priceRange?: string | null;
    images: { imageUrl: string }[];
    categories?: { category: { name: string } }[];
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const { isProductFavorite, toggleFavoriteProduct } = useFavorites();
  const { addItem } = useQuoteCart();
  const isFav = isProductFavorite(product.id);

  const mainImage =
    product.images && product.images.length > 0
      ? product.images[0].imageUrl
      : 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      productId: product.id,
      productName: product.name,
      category: product.category,
      productImage: mainImage,
      quantity: 10,
      sizes: { M: 5, G: 5 },
      customizationPositions: ['Frente'],
      hasCustomArt: false,
    });

    trackEvent('add_to_quote', { productId: product.id, productName: product.name });
    toast.success(`${product.name} adicionado ao seu orçamento!`);
  };

  return (
    <div className="group bg-white border-2 border-[#EEEEEE] hover:border-[#283353]/30 rounded-[22px] overflow-hidden shadow-[0_10px_30px_-20px_rgba(40,51,83,0.16)] hover:shadow-[0_18px_36px_-18px_rgba(40,51,83,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
      {/* Top Image Container */}
      <div className="relative h-36 sm:h-60 w-full bg-[#F8F9FA] overflow-hidden">
        <Link href={`/produtos/${product.slug}`}>
          <Image
            src={mainImage}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Favorite Heart Button */}
        <button
          onClick={() => toggleFavoriteProduct(product.id)}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full border transition-all shadow-sm ${
            isFav
              ? 'bg-[#EF4444] text-white border-[#EF4444]'
              : 'bg-white/90 text-[#64748B] border-[#E5E7EB] hover:text-[#EF4444]'
          }`}
          title={isFav ? 'Remover dos favoritos' : 'Favoritar produto'}
        >
          <Heart className={`w-3.5 sm:w-4 h-3.5 sm:h-4 ${isFav ? 'fill-white' : ''}`} />
        </button>

        {/* Category Badges */}
        {product.categories && product.categories.length > 0 && (
          <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1 bg-white/95 backdrop-blur-sm border border-[#E5E7EB] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
            {product.categories.slice(0, 1).map((c, idx) => (
              <span key={idx} className="text-[9px] sm:text-[10px] font-extrabold text-[#283353]">
                {c.category.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <Link href={`/produtos/${product.slug}`}>
            <h3 className="font-extrabold text-xs sm:text-base text-[#0F172A] hover:text-[#283353] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-[11px] sm:text-xs text-[#64748B] font-medium line-clamp-2 leading-relaxed hidden sm:block">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-1 pt-0.5">
            <span className="text-[9px] sm:text-[10px] font-semibold bg-[#F4F5F7] text-[#475569] px-2 py-0.5 rounded-full">
              Personalizável
            </span>
          </div>
        </div>

        {/* Price tag note */}
        <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between">
          <span className="text-[10px] sm:text-xs text-[#283353] font-bold truncate">
            {product.priceRange || 'Sob Orçamento'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <Link
            href={`/produtos/${product.slug}`}
            className="flex items-center justify-center gap-1 bg-[#F4F5F7] hover:bg-[#E5E7EB] text-[#0F172A] text-[10px] sm:text-xs font-bold py-2 sm:py-2.5 rounded-xl transition-all active:scale-95"
          >
            <Eye className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Detalhes</span>
            <span className="sm:hidden">Ver</span>
          </Link>

          <button
            onClick={handleQuickAdd}
            className="flex items-center justify-center gap-1 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] text-[10px] sm:text-xs font-extrabold py-2 sm:py-2.5 rounded-xl shadow-xs transition-all active:scale-95"
          >
            <Plus className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span>Orçar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
