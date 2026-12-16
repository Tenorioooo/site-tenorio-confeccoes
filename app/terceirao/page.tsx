import React from 'react';
import type { Metadata } from 'next';
import TerceiraoClient, {
  TerceiraoPrintItem,
  TerceiraoTestimonialItem,
} from './TerceiraoClient';
import { getTerceiraoCombos } from '@/lib/terceiraoServer';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Camisetas & Kits para Terceirão e Formandos | Tenório Confecções',
  description:
    'Camisetas 100% algodão penteado, moletons flanelados 320g, jaquetas college e kits completos para Terceirão e formandos. Amostra virtual, nomes individuais e entrega para todo o Brasil.',
  keywords: [
    'camiseta terceirao',
    'terceirao formandos',
    'moletom terceirao',
    'kit formatura terceirao',
    'uniforme formandos',
    'jaqueta college terceirao',
    'tenorio confeccoes',
  ],
};

function isTerceiraoRelated(print: { name: string; categories: string[] }): boolean {
  const haystack = `${print.name} ${print.categories.join(' ')}`.toLowerCase();
  return (
    haystack.includes('terceir') ||
    haystack.includes('formand') ||
    haystack.includes('formatura') ||
    haystack.includes('turma') ||
    haystack.includes('escolar')
  );
}

export default async function TerceiraoPage() {
  const combos = await getTerceiraoCombos();

  let prints: TerceiraoPrintItem[] = [];
  let testimonials: TerceiraoTestimonialItem[] = [];
  let logoUrl = '/logo/LOGO2 - TENÓRIO CONFECÇÕES.png';
  let whatsappNumber = '5518991795656';

  try {
    const [dbPrints, dbTestimonials, dbSettings] = await Promise.all([
      prisma.print.findMany({
        where: {
          active: true,
          categories: {
            some: {
              category: {
                name: {
                  contains: 'uniforme',
                  mode: 'insensitive',
                },
              },
            },
          },
        },
        include: {
          categories: {
            include: { category: true },
          },
        },
        orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      }),
      prisma.testimonial.findMany({
        where: { active: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.siteSetting.findMany({
        where: {
          key: { in: ['logo_url', 'whatsapp_number'] },
        },
      }),
    ]);

    prints = dbPrints
      .map((p) => ({
        id: p.id,
        code: p.code,
        name: p.name,
        imageUrl: p.imageUrl,
        featured: p.featured,
        categories: p.categories.map((c) => c.category.name),
      }))
      .sort((a, b) => {
        const aRel = isTerceiraoRelated(a) ? 1 : 0;
        const bRel = isTerceiraoRelated(b) ? 1 : 0;
        if (aRel !== bRel) return bRel - aRel;
        if (a.featured !== b.featured) return Number(b.featured) - Number(a.featured);
        return 0;
      });

    testimonials = dbTestimonials.map((t) => ({
      id: t.id,
      name: t.name,
      city: t.city,
      text: t.text,
      rating: t.rating || 5,
      image: t.image,
    }));

    for (const s of dbSettings) {
      if (s.key === 'logo_url' && s.value?.trim()) {
        logoUrl = s.value.trim();
      }
      if (s.key === 'whatsapp_number' && s.value?.trim()) {
        const clean = s.value.replace(/\D/g, '');
        if (clean.length >= 10) {
          whatsappNumber = clean.startsWith('55') ? clean : `55${clean}`;
        }
      }
    }
  } catch (error) {
    console.error('Error loading Terceirao page data:', error);
  }

  return (
    <TerceiraoClient
      initialCombos={combos}
      initialPrints={prints}
      initialTestimonials={testimonials}
      logoUrl={logoUrl}
      whatsappNumber={whatsappNumber}
    />
  );
}
