import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { DEFAULT_TERCEIRAO_ITEMS } from '@/lib/terceiraoData';
import { getTerceiraoItems } from '@/lib/terceiraoServer';

export async function GET() {
  try {
    const items = await getTerceiraoItems();
    return NextResponse.json(items);
  } catch (error: any) {
    console.error('Erro ao buscar itens do Terceirão:', error);
    return NextResponse.json({ error: 'Erro ao buscar itens' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    if (!Array.isArray(body)) {
      return NextResponse.json(
        { error: 'O payload de itens deve ser um array.' },
        { status: 400 }
      );
    }

    const itemsJson = JSON.stringify(body);

    await prisma.siteSetting.upsert({
      where: { key: 'terceirao_items' },
      update: { value: itemsJson },
      create: { key: 'terceirao_items', value: itemsJson },
    });

    return NextResponse.json({ success: true, count: body.length });
  } catch (error: any) {
    console.error('Erro ao atualizar itens do Terceirão:', error);
    return NextResponse.json(
      { error: 'Erro ao salvar itens: ' + (error?.message || '') },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body?.action === 'reset') {
      await prisma.siteSetting.upsert({
        where: { key: 'terceirao_items' },
        update: { value: JSON.stringify(DEFAULT_TERCEIRAO_ITEMS) },
        create: {
          key: 'terceirao_items',
          value: JSON.stringify(DEFAULT_TERCEIRAO_ITEMS),
        },
      });
      return NextResponse.json({ success: true, items: DEFAULT_TERCEIRAO_ITEMS });
    }

    return NextResponse.json({ error: 'Ação inválida.' }, { status: 400 });
  } catch (error: any) {
    console.error('Erro na ação de itens do Terceirão:', error);
    return NextResponse.json(
      { error: 'Erro ao processar ação: ' + (error?.message || '') },
      { status: 500 }
    );
  }
}

