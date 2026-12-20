'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useQuoteCart } from '@/lib/cart';
import { useFavorites } from '@/lib/favorites';
import { toast } from 'sonner';
import {
  Sparkles,
  Heart,
  Check,
  Plus,
  Minus,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  ArrowLeft,
  ShoppingBag,
  FileText,
  TrendingDown,
  Zap,
  Ruler,
} from 'lucide-react';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { trackEvent } from '@/lib/analytics';
import { 
  calculateProductPrice, 
  calculateDetailedProductPrice, 
  parsePricingTiers, 
  parseProductPricing, 
  formatCurrency 
} from '@/lib/pricing';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  // Personalization tab state: 'catalog' vs 'custom'
  const [personalizationType, setPersonalizationType] = useState<'catalog' | 'custom'>('catalog');
  const [selectedPrintCode, setSelectedPrintCode] = useState<string>('EST-001');

  // Custom Art Upload state
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; url: string; size: number }[]>([]);
  const [uploading, setUploading] = useState(false);

  // Customization Positions
  const [positions, setPositions] = useState<string[]>(['Frente']);

  // Active variant tab in tier table preview
  const [activeTierVariantTab, setActiveTierVariantTab] = useState<string>('');

  // Sizes breakdown matrix — starts empty, filled after product loads
  const [sizeQuantities, setSizeQuantities] = useState<{ [size: string]: number }>({});
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Observations
  const [notes, setNotes] = useState('');

  const { addItem } = useQuoteCart();
  const { isProductFavorite, toggleFavoriteProduct } = useFavorites();

  // Helper function to get default sizes based on category
  const getDefaultSizesForCategory = (category?: string) => {
    const nonClothing = ['Canecas', 'Bandeiras', 'Wind Banner', 'Outros'];
    if (category && nonClothing.some((c) => category.toLowerCase().includes(c.toLowerCase()))) {
      return ['Tamanho Único'];
    }
    return ['PP', 'P', 'M', 'G', 'GG', 'XGG'];
  };

  const DEFAULT_COLORS = ['Branco', 'Preto', 'Azul Marinho', 'Cinza Mescla', 'Vermelho'];

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
          if (data.images && data.images.length > 0) {
            setActiveImage(data.images[0].imageUrl);
          }

          // Parse colors with fallback
          let colors: string[] = [];
          try {
            const parsed = typeof data.availableColors === 'string' ? JSON.parse(data.availableColors) : data.availableColors;
            if (Array.isArray(parsed) && parsed.length > 0) {
              colors = parsed.filter(Boolean);
            }
          } catch (e) {
            colors = [];
          }
          if (colors.length === 0) {
            colors = DEFAULT_COLORS;
          }
          setSelectedColor(colors[0] || 'Padrão');

          // Parse sizes with fallback
          let sizes: string[] = [];
          try {
            const parsed = typeof data.availableSizes === 'string' ? JSON.parse(data.availableSizes) : data.availableSizes;
            if (Array.isArray(parsed) && parsed.length > 0) {
              sizes = parsed.filter(Boolean);
            }
          } catch (e) {
            sizes = [];
          }
          if (sizes.length === 0) {
            sizes = getDefaultSizesForCategory(data.category);
          }

          // Initialize size quantities
          const initialQtys: { [size: string]: number } = {};
          sizes.forEach((s: string) => { initialQtys[s] = 0; });
          setSizeQuantities(initialQtys);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    if (slug) {
      fetchProduct();
      trackEvent('view_product', { slug });
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center bg-white text-[#0F172A] min-h-screen flex items-center justify-center">
        <div className="space-y-4">
          <div className="w-12 h-12 border-4 border-[#283353] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-[#64748B] text-sm font-medium">Carregando detalhes do produto...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-32 text-center bg-white text-[#0F172A] min-h-screen flex items-center justify-center">
        <div className="space-y-4 max-w-md px-4">
          <h2 className="text-2xl font-extrabold">Produto não encontrado</h2>
          <p className="text-sm text-[#64748B]">O produto solicitado não existe ou foi desativado.</p>
          <Link
            href="/produtos"
            className="inline-flex items-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] px-6 py-3 rounded-xl font-extrabold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Catálogo
          </Link>
        </div>
      </div>
    );
  }

  // Parse available colors & sizes for render
  let availableSizes: string[] = [];
  try {
    const parsed = typeof product.availableSizes === 'string' ? JSON.parse(product.availableSizes) : product.availableSizes;
    if (Array.isArray(parsed) && parsed.length > 0) {
      availableSizes = parsed.filter(Boolean);
    }
  } catch (e) {}
  if (availableSizes.length === 0) {
    availableSizes = getDefaultSizesForCategory(product.category);
  }

  let availableColors: string[] = [];
  try {
    const parsed = typeof product.availableColors === 'string' ? JSON.parse(product.availableColors) : product.availableColors;
    if (Array.isArray(parsed) && parsed.length > 0) {
      availableColors = parsed.filter(Boolean);
    }
  } catch (e) {}
  if (availableColors.length === 0) {
    availableColors = DEFAULT_COLORS;
  }

  const DEFAULT_POSITIONS_LIST = [
    'Frente',
    'Costas',
    'Manga Direita',
    'Manga Esquerda',
    'Nome Individual',
    'Número Individual',
    'Outro Local',
  ];

  let availablePositionsList = DEFAULT_POSITIONS_LIST;
  try {
    const parsed = typeof product.customizationPositions === 'string' ? JSON.parse(product.customizationPositions) : product.customizationPositions;
    if (Array.isArray(parsed) && parsed.length > 0) {
      availablePositionsList = parsed.filter(Boolean);
    }
  } catch (e) {}

  const handleSizeQtyChange = (size: string, delta: number) => {
    setSizeQuantities((prev) => {
      const current = prev[size] || 0;
      const updated = Math.max(0, current + delta);
      return { ...prev, [size]: updated };
    });
  };

  const handleSizeQtyInput = (size: string, val: string) => {
    const num = parseInt(val, 10);
    setSizeQuantities((prev) => ({
      ...prev,
      [size]: isNaN(num) || num < 0 ? 0 : num,
    }));
  };

  const totalItemQuantity = Object.values(sizeQuantities).reduce((a, b) => a + b, 0);

  const togglePosition = (pos: string) => {
    setPositions((prev) =>
      prev.includes(pos) ? prev.filter((p) => p !== pos) : [...prev, pos]
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setUploadedFiles((prev) => [...prev, { name: data.originalName, url: data.url, size: data.size }]);
        toast.success('Arquivo enviado com sucesso!');
        trackEvent('upload_art', { fileName: data.originalName });
      } else {
        const errData = await res.json();
        toast.error(errData.error || 'Erro ao enviar arquivo.');
      }
    } catch (e) {
      toast.error('Erro de conexão ao fazer upload.');
    } finally {
      setUploading(false);
    }
  };

  const handleAddToCart = () => {
    if (totalItemQuantity === 0) {
      toast.error('Por favor, informe a quantidade de pelo menos um tamanho/variação.');
      return;
    }

    const detailedPricing = calculateDetailedProductPrice(
      sizeQuantities,
      product.pricingTiers,
      product.basePrice || 0
    );

    addItem({
      productId: product.id,
      productName: `${product.name} (${selectedColor || 'Padrão'})`,
      category: product.category,
      productImage: activeImage || (product.images?.[0]?.imageUrl ?? ''),
      printCode: personalizationType === 'catalog' ? selectedPrintCode : undefined,
      printName: personalizationType === 'catalog' ? `Estampa ${selectedPrintCode}` : undefined,
      quantity: totalItemQuantity,
      unitPrice: detailedPricing.averageUnitPrice,
      totalPrice: detailedPricing.totalPrice,
      pricingTiers: product.pricingTiers,
      basePrice: product.basePrice || 0,
      sizes: sizeQuantities,
      customizationPositions: positions,
      hasCustomArt: personalizationType === 'custom',
      customArtFiles: personalizationType === 'custom' ? uploadedFiles : undefined,
      notes: notes || undefined,
    });

    trackEvent('add_to_quote', { productId: product.id, quantity: totalItemQuantity });
    toast.success('Produto adicionado ao seu orçamento!');
  };

  const isFav = isProductFavorite(product.id);

  return (
    <div className="py-10 sm:py-14 bg-white text-[#0F172A] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
          <Link href="/" className="hover:text-[#283353]">
            Início
          </Link>
          <span>/</span>
          <Link href="/produtos" className="hover:text-[#283353]">
            Produtos
          </Link>
          <span>/</span>
          <span className="text-[#283353] font-extrabold">{product.name}</span>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full rounded-[28px] overflow-hidden bg-[#F8F9FA] border border-[#E5E7EB] shadow-[0_20px_50px_-24px_rgba(40,51,83,0.2)]">
              <Image
                src={activeImage || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'}
                alt={product.name}
                fill
                priority
                className="object-cover"
              />

              <button
                onClick={() => toggleFavoriteProduct(product.id)}
                className={`absolute top-4 right-4 p-3 rounded-full border transition-all shadow-sm ${
                  isFav
                    ? 'bg-[#EF4444] text-white border-[#EF4444]'
                    : 'bg-white/90 text-[#64748B] border-[#E5E7EB] hover:text-[#EF4444]'
                }`}
                title={isFav ? 'Remover dos favoritos' : 'Favoritar'}
              >
                <Heart className={`w-5 h-5 ${isFav ? 'fill-white' : ''}`} />
              </button>

              <span className="absolute bottom-4 left-4 bg-[#FFC300] text-[#0F172A] text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase shadow-xs">
                {product.category}
              </span>
            </div>

            {/* Thumbnail Gallery Row */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img.imageUrl)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === img.imageUrl
                        ? 'border-[#283353] shadow-md'
                        : 'border-[#E5E7EB] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <Image src={img.imageUrl} alt="Thumbnail" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Product Specifications Box */}
            <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[24px] p-6 space-y-3 text-xs text-[#475569]">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#283353]">
                Especificações Técnicas
              </h4>
              <p className="leading-relaxed font-medium text-[#334155]">{product.details || product.description}</p>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E5E7EB]">
                <div>
                  <span className="text-[#64748B]">Técnicas de Impressão:</span>
                  <p className="font-bold text-[#0F172A] mt-0.5">
                    {product.printTechniques || 'Silk Screen, Sublimação, DTF HD'}
                  </p>
                </div>
                <div>
                  <span className="text-[#64748B]">Prazo Padrão:</span>
                  <p className="font-bold text-[#0F172A] mt-0.5">
                    {product.leadTime || '7 a 15 dias úteis'}
                  </p>
                </div>
                {product.minQuantity && (
                  <div className="col-span-2 pt-2 border-t border-[#E5E7EB]">
                    <span className="text-[#64748B]">Pedido Mínimo:</span>
                    <p className="font-bold text-[#16A34A] mt-0.5">{product.minQuantity}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Customizer & Configurator Form */}
          <div className="lg:col-span-6 space-y-8 bg-[#F8F9FA] border border-[#E5E7EB] rounded-[28px] p-6 sm:p-8 shadow-[0_16px_40px_-24px_rgba(40,51,83,0.18)]">
            {/* Header Info */}
            <div className="space-y-2 border-b border-[#E5E7EB] pb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">{product.name}</h1>
              <p className="text-sm text-[#64748B] font-medium leading-relaxed">{product.description}</p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="inline-block text-xs font-extrabold text-[#166534] bg-[#DCFCE7] px-3.5 py-1 rounded-full">
                  {product.priceRange || 'Consulte o valor por quantidade'}
                </span>
                {product.minQuantity && (
                  <span className="inline-block text-xs font-extrabold text-[#283353] bg-[#FFC300]/30 px-3.5 py-1 rounded-full">
                    Mínimo: {product.minQuantity}
                  </span>
                )}
              </div>
            </div>

            {/* Price Tier Table — Unified or By Variant */}
            {(() => {
              const pricingConfig = parseProductPricing(product.pricingTiers);
              const detailedCalc = calculateDetailedProductPrice(
                sizeQuantities,
                product.pricingTiers,
                product.basePrice || 0
              );

              if (pricingConfig.mode === 'by_variant' && pricingConfig.variantTiers) {
                const variantKeys = Object.keys(pricingConfig.variantTiers);
                if (variantKeys.length === 0) return null;

                const currentVariantKey = activeTierVariantTab && pricingConfig.variantTiers[activeTierVariantTab]
                  ? activeTierVariantTab
                  : variantKeys[0];
                const activeTiers = pricingConfig.variantTiers[currentVariantKey] || [];
                const currentVariantQty = sizeQuantities[currentVariantKey] ?? 0;
                const currentVariantCalc = calculateProductPrice(currentVariantQty > 0 ? currentVariantQty : 1, activeTiers, product.basePrice || 0);

                return (
                  <div className="space-y-3 bg-white border border-[#E5E7EB] rounded-2xl p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingDown className="w-4 h-4 text-[#283353]" />
                        <span className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider">
                          Tabela de Preços por Variação:
                        </span>
                      </div>
                      <span className="text-[11px] text-[#283353] font-extrabold bg-[#FFC300]/30 px-2.5 py-0.5 rounded-full">
                        Preço por {currentVariantKey}
                      </span>
                    </div>

                    {/* Variant Tabs */}
                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {variantKeys.map((vKey) => (
                        <button
                          key={vKey}
                          type="button"
                          onClick={() => setActiveTierVariantTab(vKey)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                            currentVariantKey === vKey
                              ? 'bg-[#283353] text-white border-[#283353]'
                              : 'bg-[#F4F5F7] text-[#475569] border-[#E5E7EB] hover:text-[#0F172A]'
                          }`}
                        >
                          {vKey}
                        </button>
                      ))}
                    </div>

                    {/* Tiers for currently selected variant tab */}
                    <div className="grid gap-1.5">
                      {activeTiers.map((tier, i) => {
                        const isActive = currentVariantCalc.activeTier?.minQty === tier.minQty && currentVariantQty > 0;
                        const discount = i > 0 && activeTiers[0].unitPrice > 0 ? Math.round(((activeTiers[0].unitPrice - tier.unitPrice) / activeTiers[0].unitPrice) * 100) : 0;

                        return (
                          <div
                            key={i}
                            className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                              isActive
                                ? 'bg-[#283353] text-white border-[#283353]'
                                : 'bg-[#F8F9FA] text-[#475569] border-[#E5E7EB]'
                            }`}
                          >
                            <span>
                              {tier.minQty}{tier.maxQty ? `–${tier.maxQty}` : '+'} un de {currentVariantKey}
                            </span>
                            <div className="flex items-center gap-2">
                              {discount > 0 && (
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${isActive ? 'bg-[#FFC300] text-[#0F172A]' : 'bg-[#DCFCE7] text-[#166534]'}`}>
                                  -{discount}%
                                </span>
                              )}
                              <span className={`text-sm ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>
                                {formatCurrency(tier.unitPrice)}/un
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Combined Live Calc Summary */}
                    {totalItemQuantity > 0 && (
                      <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl p-3 space-y-1.5 mt-2">
                        <div className="flex items-center justify-between text-xs text-[#64748B]">
                          <span className="font-bold text-[#0F172A]">Resumo da Seleção:</span>
                          <span className="text-[#16A34A] font-extrabold text-sm">
                            Total: {formatCurrency(detailedCalc.totalPrice)}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#64748B] space-y-0.5 pt-1 border-t border-[#E5E7EB]">
                          {detailedCalc.breakdown.filter((b) => b.quantity > 0).map((b) => (
                            <div key={b.variant} className="flex justify-between">
                              <span>• {b.quantity}x {b.variant} ({formatCurrency(b.unitPrice)}/un)</span>
                              <span className="text-[#0F172A] font-bold">{formatCurrency(b.subtotal)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              // Unified Mode
              const tiers = pricingConfig.tiers || [];
              if (tiers.length === 0) return null;
              const pricing = calculateProductPrice(totalItemQuantity, tiers, product.basePrice || 0);

              return (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-[#16A34A]" />
                    <span className="text-xs font-extrabold text-[#283353] uppercase tracking-wider">Preços por Quantidade:</span>
                  </div>
                  <div className="grid gap-1.5">
                    {tiers.map((tier, i) => {
                      const isActive = pricing.activeTier?.minQty === tier.minQty;
                      const discount = i > 0 && tiers[0].unitPrice > 0 ? Math.round(((tiers[0].unitPrice - tier.unitPrice) / tiers[0].unitPrice) * 100) : 0;
                      return (
                        <div
                          key={i}
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                            isActive && totalItemQuantity > 0
                              ? 'bg-[#283353] text-white border-[#283353]'
                              : 'bg-white text-[#475569] border-[#E5E7EB]'
                          }`}
                        >
                          <span>
                            {tier.minQty}{tier.maxQty ? `–${tier.maxQty}` : '+'} peças
                          </span>
                          <div className="flex items-center gap-2">
                            {discount > 0 && (
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${isActive && totalItemQuantity > 0 ? 'bg-[#FFC300] text-[#0F172A]' : 'bg-[#DCFCE7] text-[#166534]'}`}>
                                -{discount}%
                              </span>
                            )}
                            <span className={`text-sm ${isActive && totalItemQuantity > 0 ? 'text-white' : 'text-[#0F172A]'}`}>
                              {formatCurrency(tier.unitPrice)}/un
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Live calc summary */}
                  {totalItemQuantity > 0 && (
                    <div className="flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-3.5 py-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#64748B] font-medium">
                        <Zap className="w-3.5 h-3.5 text-[#FFC300]" />
                        <span>{totalItemQuantity} peças × {formatCurrency(pricing.unitPrice)}</span>
                      </div>
                      <div className="text-sm font-extrabold text-[#16A34A]">
                        {formatCurrency(pricing.total)}
                      </div>
                    </div>
                  )}

                  {/* Upsell nudge */}
                  {pricing.nextTier && pricing.diffForNextTier > 0 && (
                    <div className="flex items-center gap-2 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl px-3.5 py-2 text-[11px] text-[#92400E] font-bold">
                      <Zap className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      Adicione mais {pricing.diffForNextTier} peças e economize {pricing.potentialSavingsPercent}% por unidade!
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Step 1: Color Selection */}
            {availableColors.length > 0 && (
              <div className="space-y-3">
                <label className="text-xs font-extrabold text-[#283353] uppercase tracking-wider block">
                  1. Escolha a Cor Base:
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all border ${
                        selectedColor === color
                          ? 'bg-[#283353] text-white border-[#283353] shadow-xs'
                          : 'bg-white text-[#475569] border-[#E5E7EB] hover:border-[#283353]/40'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Personalization Type (Catalog vs Custom Art) */}
            <div className="space-y-3">
              <label className="text-xs font-extrabold text-[#283353] uppercase tracking-wider block">
                2. Escolha sua Personalização:
              </label>

              {/* Tabs */}
              <div className="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-2xl border border-[#E5E7EB]">
                <button
                  onClick={() => setPersonalizationType('catalog')}
                  className={`py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    personalizationType === 'catalog'
                      ? 'bg-[#FFC300] text-[#0F172A] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Estampas do Catálogo</span>
                </button>

                <button
                  onClick={() => setPersonalizationType('custom')}
                  className={`py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    personalizationType === 'custom'
                      ? 'bg-[#FFC300] text-[#0F172A] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  <span>Tenho Minha Própria Arte</span>
                </button>
              </div>

              {/* Tab Content 1: Catalog Prints */}
              {personalizationType === 'catalog' && (
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F172A]">Código da Estampa Escolhida:</span>
                    <Link href="/estampas" className="text-xs font-bold text-[#283353] hover:underline">
                      Ver Catálogo de Estampas →
                    </Link>
                  </div>
                  <input
                    type="text"
                    placeholder="Ex: EST-001, EST-002, EST-008..."
                    value={selectedPrintCode}
                    onChange={(e) => setSelectedPrintCode(e.target.value.toUpperCase())}
                    className="w-full bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-xs text-[#0F172A] uppercase font-bold focus:border-[#283353] focus:outline-none"
                  />
                  <p className="text-[11px] text-[#64748B]">
                    Insira o código da estampa desejada. Você pode pesquisar todas as estampas no nosso catálogo.
                  </p>
                </div>
              )}

              {/* Tab Content 2: Custom Artwork Upload */}
              {personalizationType === 'custom' && (
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 space-y-3">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#0F172A] block">Envie sua Própria Imagem/Arte:</span>
                    <p className="text-[11px] text-[#64748B]">
                      Formatos aceitos: JPG, PNG, PDF, SVG, WEBP (máx. 15MB).
                    </p>
                  </div>

                  <label className="border-2 border-dashed border-[#CBD5E1] hover:border-[#283353] rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors text-center bg-[#F8F9FA]">
                    <Upload className="w-6 h-6 text-[#283353] mb-2" />
                    <span className="text-xs font-bold text-[#0F172A]">
                      {uploading ? 'Enviando arquivo...' : 'Clique para selecionar seu arquivo'}
                    </span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf,.svg,.webp"
                      onChange={handleFileUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold text-[#0F172A]">Arquivos Anexados:</span>
                      {uploadedFiles.map((f, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between bg-[#F8F9FA] p-2.5 rounded-xl border border-[#E5E7EB] text-xs"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <FileText className="w-4 h-4 text-[#16A34A] shrink-0" />
                            <span className="truncate text-[#0F172A] font-medium">{f.name}</span>
                          </div>
                          <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Step 3: Size Quantities Distribution */}
            <div className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <label className="text-xs font-extrabold text-[#283353] uppercase tracking-wider">
                    3. Divisão por Tamanhos:
                  </label>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsSizeGuideOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#283353] bg-white hover:bg-[#FFC300]/25 border border-[#E5E7EB] px-2.5 py-1 rounded-full transition-all"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Guia de Medidas</span>
                  </button>
                </div>
                <span className="text-xs font-extrabold text-[#283353]">
                  Total: {totalItemQuantity} unidades
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {availableSizes.map((size) => {
                  const qty = sizeQuantities[size] ?? 0;
                  const isSelected = qty > 0;

                  const pricingConfig = parseProductPricing(product.pricingTiers);
                  let variantPriceTag = '';
                  if (pricingConfig.mode === 'by_variant' && pricingConfig.variantTiers && pricingConfig.variantTiers[size]) {
                    const vTiers = pricingConfig.variantTiers[size];
                    if (vTiers.length > 0) {
                      const activeVPrice = calculateProductPrice(qty > 0 ? qty : 1, vTiers, product.basePrice || 0);
                      variantPriceTag = `${formatCurrency(activeVPrice.unitPrice)}/un`;
                    }
                  }

                  return (
                    <div
                      key={size}
                      className={`border-2 rounded-2xl p-3 flex flex-col justify-between gap-2 transition-all ${
                        isSelected
                          ? 'bg-[#FFFBEB] border-[#FFC300] shadow-xs'
                          : 'bg-white border-[#E5E7EB] hover:border-[#283353]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-extrabold text-sm ${isSelected ? 'text-[#283353]' : 'text-[#0F172A]'}`}>
                          {size}
                        </span>
                        {variantPriceTag && (
                          <span className="text-[10px] font-bold text-[#283353] bg-[#F4F5F7] px-2 py-0.5 rounded-full">
                            {variantPriceTag}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-[#64748B] font-medium">Qtd:</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleSizeQtyChange(size, -1); }}
                            className="w-8 h-8 rounded-xl bg-[#F4F5F7] hover:bg-[#FEE2E2] hover:text-[#DC2626] border border-[#E5E7EB] text-[#0F172A] flex items-center justify-center font-bold text-sm transition-all active:scale-90 select-none shrink-0"
                            title="Diminuir 1"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min="0"
                            value={qty === 0 ? '' : qty}
                            placeholder="0"
                            onChange={(e) => handleSizeQtyInput(size, e.target.value)}
                            className="w-12 h-8 text-center font-extrabold text-sm text-[#0F172A] bg-[#F8F9FA] border border-[#E5E7EB] rounded-lg focus:border-[#283353] focus:outline-none tabular-nums"
                          />
                          <button
                            type="button"
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleSizeQtyChange(size, 1); }}
                            className="w-8 h-8 rounded-xl bg-[#F4F5F7] hover:bg-[#FFC300] border border-[#E5E7EB] text-[#0F172A] flex items-center justify-center font-bold text-sm transition-all active:scale-90 select-none shrink-0"
                            title="Aumentar 1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Customization Positions */}
            <div className="space-y-3">
              <label className="text-xs font-extrabold text-[#283353] uppercase tracking-wider block">
                4. Locais de Personalização:
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {availablePositionsList.map((pos) => {
                  const isChecked = positions.includes(pos);

                  return (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => togglePosition(pos)}
                      className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-between border transition-all ${
                        isChecked
                          ? 'bg-[#283353] text-white border-[#283353]'
                          : 'bg-white text-[#475569] border-[#E5E7EB] hover:border-[#283353]/40'
                      }`}
                    >
                      <span>{pos}</span>
                      {isChecked && <Check className="w-4 h-4 text-[#FFC300]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Observations */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-[#283353] uppercase tracking-wider block">
                5. Observações Especiais para este item:
              </label>
              <textarea
                placeholder="Ex: Gostaria de nomes individuais nas costas, gola em cor contraste, etc."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white border border-[#E5E7EB] rounded-xl p-3 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:border-[#283353] focus:outline-none h-20 resize-none"
              />
            </div>

            {/* CTA Button */}
            <button
              onClick={handleAddToCart}
              className="w-full inline-flex items-center justify-center gap-3 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold py-4 rounded-xl shadow-[0_10px_25px_-10px_rgba(255,195,0,0.85)] text-base transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <Sparkles className="w-5 h-5" />
              <span>Adicionar ao Meu Orçamento</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal Guia de Tamanhos */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        initialCategory={product?.category}
      />
    </div>
  );
}
