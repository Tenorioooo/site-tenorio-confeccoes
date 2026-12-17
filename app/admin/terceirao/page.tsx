'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  GraduationCap,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Copy,
  ExternalLink,
  Upload,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  MessageCircle,
  Check,
  ImageIcon,
  LayoutList,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  DEFAULT_TERCEIRAO_ITEMS,
  TerceiraoProductItem,
} from '@/lib/terceiraoData';

async function compressImageFile(file: File): Promise<File> {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml' || file.type === 'image/gif') {
    return file;
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      try {
        URL.revokeObjectURL(objectUrl);
        const MAX_DIM = 1400;
        let { width, height } = img;

        if (width > MAX_DIM || height > MAX_DIM) {
          if (width >= height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size >= file.size) {
              resolve(file);
              return;
            }
            const baseName = file.name.replace(/\.[^/.]+$/, '') || 'produto';
            resolve(new File([blob], `${baseName}.webp`, { type: 'image/webp' }));
          },
          'image/webp',
          0.82
        );
      } catch {
        resolve(file);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

async function parseErrorMessage(res: Response, fallback: string): Promise<string> {
  if (res.status === 413) {
    return 'As imagens ficaram muito pesadas para salvar de uma vez. Tente reenviar a foto (agora ela é otimizada automaticamente).';
  }
  try {
    const text = await res.text();
    if (!text) return `${fallback} (HTTP ${res.status})`;
    try {
      const json = JSON.parse(text);
      return json.error || json.message || `${fallback} (HTTP ${res.status})`;
    } catch {
      return `${fallback} (HTTP ${res.status})`;
    }
  } catch {
    return `${fallback} (HTTP ${res.status})`;
  }
}

export default function AdminTerceiraoPage() {
  const [items, setItems] = useState<TerceiraoProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadItems() {
      try {
        setLoading(true);
        const res = await fetch('/api/terceirao/items');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setItems(data);
            setActiveId(data[0].id);
            return;
          }
        }
        setItems(DEFAULT_TERCEIRAO_ITEMS);
        setActiveId(DEFAULT_TERCEIRAO_ITEMS[0].id);
      } catch (e) {
        console.error('Erro ao carregar itens do Terceirão:', e);
        setItems(DEFAULT_TERCEIRAO_ITEMS);
        setActiveId(DEFAULT_TERCEIRAO_ITEMS[0].id);
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  const activeIndex = items.findIndex((item) => item.id === activeId);
  const activeItem = activeIndex >= 0 ? items[activeIndex] : items[0];

  const updateActiveItem = (patch: Partial<TerceiraoProductItem>) => {
    const targetIdx = activeIndex >= 0 ? activeIndex : 0;
    if (!items[targetIdx]) return;
    setItems((prev) => {
      const copy = [...prev];
      copy[targetIdx] = { ...copy[targetIdx], ...patch };
      return copy;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/terceirao/items', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(items),
      });

      if (res.ok) {
        toast.success('Produtos do Terceirão salvos e atualizados no site!');
      } else {
        const errMsg = await parseErrorMessage(res, 'Erro ao salvar');
        toast.error(errMsg);
      }
    } catch (e: any) {
      toast.error('Erro de conexão ao salvar alterações: ' + (e?.message || 'verifique sua internet'));
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !confirm(
        'Tem certeza que deseja restaurar os 4 produtos originais de fábrica? Suas edições atuais serão substituídas.'
      )
    ) {
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/terceirao/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });

      if (res.ok) {
        const data = await res.json();
        const resetItems = data.items || DEFAULT_TERCEIRAO_ITEMS;
        setItems(resetItems);
        if (resetItems.length) setActiveId(resetItems[0].id);
        toast.success('Produtos restaurados para o padrão original!');
      } else {
        toast.error('Erro ao restaurar produtos.');
      }
    } catch {
      toast.error('Erro de conexão ao restaurar.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddItem = () => {
    const newId = `item-${Date.now()}`;
    const newItem: TerceiraoProductItem = {
      id: newId,
      eyebrow: 'NOVO ITEM PERSONALIZADO',
      title: 'Novo Produto do Kit',
      description:
        'Descreva aqui os diferenciais deste produto para a turma do Terceirão.',
      image: '/images/terceirao/combo-gold.jpg',
      highlights: [
        'Personalizado com a mesma arte da turma',
        'Alta qualidade e durabilidade',
        'Condições especiais para formandos',
      ],
      ctaLabel: 'Quero incluir este item',
      whatsappText:
        'Olá Tenório Confecções! Quero incluir este produto no pedido da minha turma de Terceirão!',
      active: true,
    };

    setItems((prev) => [...prev, newItem]);
    setActiveId(newId);
    toast.success('Novo produto adicionado! Edite e clique em Salvar.');
  };

  const handleDuplicateItem = () => {
    if (!activeItem) return;
    const newId = `item-${Date.now()}`;
    const copy: TerceiraoProductItem = {
      ...activeItem,
      id: newId,
      title: `${activeItem.title} (Cópia)`,
      highlights: [...activeItem.highlights],
    };
    setItems((prev) => [...prev, copy]);
    setActiveId(newId);
    toast.success('Produto duplicado! Lembre-se de clicar em Salvar.');
  };

  const handleDeleteItem = (id: string) => {
    if (items.length <= 1) {
      toast.error('É necessário manter pelo menos 1 produto na seção.');
      return;
    }
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;

    const filtered = items.filter((i) => i.id !== id);
    setItems(filtered);
    if (activeId === id && filtered.length > 0) {
      setActiveId(filtered[0].id);
    }
    toast.success('Produto removido. Clique em Salvar para confirmar.');
  };

  const handleMoveItem = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const optimizedFile = await compressImageFile(file);
      const formData = new FormData();
      formData.append('file', optimizedFile);
      formData.append('folder', 'terceirao');

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        updateActiveItem({ image: data.url });
        toast.success('Foto otimizada e enviada! Clique em Salvar para publicar.');
      } else {
        const errMsg = await parseErrorMessage(res, 'Erro no upload');
        toast.error(errMsg);
      }
    } catch {
      toast.error('Erro ao conectar com o servidor de upload.');
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddHighlight = () => {
    if (!activeItem) return;
    updateActiveItem({
      highlights: [...activeItem.highlights, 'Novo destaque do produto'],
    });
  };

  const handleUpdateHighlight = (idx: number, value: string) => {
    if (!activeItem) return;
    const copy = [...activeItem.highlights];
    copy[idx] = value;
    updateActiveItem({ highlights: copy });
  };

  const handleDeleteHighlight = (idx: number) => {
    if (!activeItem) return;
    updateActiveItem({
      highlights: activeItem.highlights.filter((_, i) => i !== idx),
    });
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium">Carregando produtos do Terceirão...</span>
        </div>
      </div>
    );
  }

  // Índice visual entre os itens ativos para mostrar se fica Imagem-Texto ou Texto-Imagem
  const visibleItemsBefore = activeItem
    ? items
        .slice(0, activeIndex >= 0 ? activeIndex : 0)
        .filter((i) => i.active !== false).length
    : 0;
  const isReversedPreview = visibleItemsBefore % 2 === 1;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Produtos do Terceirão
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Edite as fotos, textos, destaques e ordem das fileiras individuais da página{' '}
            <span className="text-amber-400 font-semibold">/terceirao</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/terceirao"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-amber-400" />
            <span>Ver Página</span>
          </Link>

          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restaurar Padrão</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-black shadow-lg shadow-amber-500/20 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Salvando...' : 'Salvar Alterações'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Sidebar List + Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lista Lateral de Produtos */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <LayoutList className="w-4 h-4 text-amber-400" />
              Fileiras ({items.length})
            </span>
            <button
              type="button"
              onClick={handleAddItem}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-bold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Adicionar</span>
            </button>
          </div>

          <div className="space-y-2">
            {items.map((item, idx) => {
              const isSelected = activeItem?.id === item.id;
              const isHidden = item.active === false;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'bg-slate-800/90 border-amber-500/60 shadow-md'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  } ${isHidden ? 'opacity-55' : ''}`}
                >
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-900 border border-slate-700 shrink-0">
                    <Image
                      src={item.image || '/images/terceirao/combo-gold.jpg'}
                      alt={item.title}
                      fill
                      unoptimized={item.image?.startsWith('data:')}
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-black text-amber-400">
                        #{idx + 1}
                      </span>
                      <p className="text-sm font-bold text-white truncate">
                        {item.title || 'Sem título'}
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      {isHidden
                        ? 'Oculto no site'
                        : idx % 2 === 0
                        ? 'Imagem esquerda • Texto direita'
                        : 'Texto esquerda • Imagem direita'}
                    </p>
                  </div>

                  {/* Botões de ordem */}
                  <div
                    className="flex flex-col gap-0.5 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleMoveItem(idx, 'up')}
                      disabled={idx === 0}
                      title="Subir"
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-25"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveItem(idx, 'down')}
                      disabled={idx === items.length - 1}
                      title="Descer"
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-25"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Editor do Produto Selecionado */}
        {activeItem && (
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
            {/* Top actions do item */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Editando: {activeItem.title}
                </h2>
                <p className="text-xs text-slate-400">
                  No desktop aparecerá como:{' '}
                  <span className="text-amber-400 font-semibold">
                    {isReversedPreview
                      ? 'Texto à esquerda — Imagem à direita'
                      : 'Imagem à esquerda — Texto à direita'}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateActiveItem({ active: activeItem.active === false })
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    activeItem.active === false
                      ? 'bg-slate-800 text-slate-400 border-slate-700'
                      : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  }`}
                >
                  {activeItem.active === false ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Oculto</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Visível</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDuplicateItem}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Duplicar</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteItem(activeItem.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-300 text-xs font-bold border border-red-500/30"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Excluir</span>
                </button>
              </div>
            </div>

            {/* 1. Foto do Produto */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                <span>1. Foto do Produto</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                  <Image
                    src={activeItem.image || '/images/terceirao/combo-gold.jpg'}
                    alt={activeItem.title}
                    fill
                    unoptimized={activeItem.image?.startsWith('data:')}
                    className="object-cover"
                    sizes="300px"
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingImage}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors disabled:opacity-50"
                  >
                    <Upload className="w-4 h-4" />
                    <span>
                      {uploadingImage
                        ? 'Enviando foto...'
                        : 'Subir Nova Foto do Computador'}
                    </span>
                  </button>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">
                      Ou cole o caminho/URL da imagem:
                    </label>
                    <input
                      type="text"
                      value={activeItem.image}
                      onChange={(e) => updateActiveItem({ image: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                      placeholder="/images/terceirao/combo-moletom.jpg"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Textos Principais */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Etiqueta Superior (em caixa alta)
                  </label>
                  <input
                    type="text"
                    value={activeItem.eyebrow}
                    onChange={(e) => updateActiveItem({ eyebrow: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    placeholder="Ex: CONFORTO & ALTA GRAMATURA"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Título do Produto
                  </label>
                  <input
                    type="text"
                    value={activeItem.title}
                    onChange={(e) => updateActiveItem({ title: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    placeholder="Ex: Moletom Canguru Flanelado"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Descrição
                </label>
                <textarea
                  rows={3}
                  value={activeItem.description}
                  onChange={(e) => updateActiveItem({ description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 leading-relaxed"
                  placeholder="Descreva o produto de forma clara e atrativa..."
                />
              </div>
            </div>

            {/* 3. Lista de Destaques (Checkmarks) */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Destaques do Produto (Tópicos)</span>
                </label>
                <button
                  type="button"
                  onClick={handleAddHighlight}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Adicionar Tópico</span>
                </button>
              </div>

              <div className="space-y-2">
                {activeItem.highlights.map((h, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={h}
                      onChange={(e) => handleUpdateHighlight(idx, e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-amber-500"
                      placeholder="Ex: Tecido 3 cabos 320g/m²"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteHighlight(idx)}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-300 transition-colors"
                      title="Remover tópico"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Botão e WhatsApp */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>Botão &amp; Mensagem do WhatsApp</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Texto do Botão
                  </label>
                  <input
                    type="text"
                    value={activeItem.ctaLabel}
                    onChange={(e) => updateActiveItem({ ctaLabel: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    placeholder="Ex: Quero incluir o Moletom"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Mensagem pré-preenchida no WhatsApp
                  </label>
                  <input
                    type="text"
                    value={activeItem.whatsappText}
                    onChange={(e) =>
                      updateActiveItem({ whatsappText: e.target.value })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
                    placeholder="Olá Tenório Confecções! Quero adicionar..."
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
