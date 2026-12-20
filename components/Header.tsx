'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useQuoteCart } from '@/lib/cart';
import { ShoppingBag, Menu, X, ChevronRight, Sparkles } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalQuantity, setIsDrawerOpen } = useQuoteCart();
  const [logoUrl, setLogoUrl] = useState('/logo/LOGO2 - TENÓRIO CONFECÇÕES.png');

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.logo_url) setLogoUrl(data.logo_url);
      })
      .catch(() => {});
  }, []);

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Produtos', href: '/produtos' },
    { name: 'Terceirão', href: '/terceirao' },
    { name: 'Estampas', href: '/estampas' },
    { name: 'Empresas', href: '/empresas' },
    { name: 'Eventos', href: '/eventos' },
    { name: 'Sobre Nós', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] text-[#0F172A] shadow-[0_4px_24px_-12px_rgba(40,51,83,0.12)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo (em preto sobre fundo branco) */}
        <Link href="/" className="flex items-center group py-1 shrink-0">
          <div className="relative flex items-center justify-center">
            <Image
              src={logoUrl}
              alt="Tenório Confecções"
              width={180}
              height={56}
              unoptimized
              className="object-contain h-9 sm:h-12 w-auto max-w-[150px] sm:max-w-[190px] brightness-0 group-hover:scale-[1.03] transition-transform"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/logo/Icon.png';
              }}
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-bold transition-colors relative py-1.5 ${
                  isActive
                    ? 'text-[#283353]'
                    : 'text-[#475569] hover:text-[#283353]'
                }`}
              >
                <span>{link.name}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[3px] rounded-full bg-[#FFC300] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quote Cart Button Badge */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="relative flex items-center gap-1.5 sm:gap-2 bg-[#F4F5F7] hover:bg-[#E5E7EB] text-[#0F172A] px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border border-[#E5E7EB] text-xs sm:text-sm font-bold transition-all active:scale-95"
            title="Ver meu orçamento"
          >
            <ShoppingBag className="w-4 h-4 text-[#283353]" />
            <span className="hidden md:inline">Meu Orçamento</span>
            {totalQuantity > 0 && (
              <span className="bg-[#283353] text-[#FFC300] font-extrabold text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">
                {totalQuantity}
              </span>
            )}
          </button>

          {/* Primary CTA */}
          <Link
            href="/orcamento"
            className="hidden sm:inline-flex items-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-[0_8px_20px_-8px_rgba(255,195,0,0.75)] transition-all hover:-translate-y-0.5 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Montar Orçamento</span>
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#0F172A] hover:bg-[#E5E7EB] rounded-xl bg-[#F4F5F7] border border-[#E5E7EB] active:scale-95 transition-transform"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu with Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-16 bg-[#0F172A]/50 backdrop-blur-sm z-30 animate-in fade-in duration-200"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="lg:hidden relative z-40 bg-white border-b border-[#E5E7EB] px-4 pt-3 pb-6 space-y-1.5 animate-in slide-in-from-top duration-200 shadow-xl">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between font-bold py-3 px-3.5 rounded-xl transition-colors text-sm ${
                    isActive
                      ? 'bg-[#FFC300]/20 text-[#283353]'
                      : 'text-[#334155] hover:text-[#283353] hover:bg-[#F4F5F7]'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/orcamento"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#FFC300] hover:bg-[#EBB300] text-[#0F172A] font-extrabold py-3.5 rounded-xl shadow-sm w-full text-center text-xs tracking-wide uppercase transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Montar Orçamento Online</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
