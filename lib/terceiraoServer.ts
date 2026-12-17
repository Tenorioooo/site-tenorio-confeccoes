import { prisma } from './db';
import {
  DEFAULT_COMBOS,
  ComboData,
  DEFAULT_TERCEIRAO_ITEMS,
  TerceiraoProductItem,
} from './terceiraoData';

export async function getTerceiraoCombos(): Promise<ComboData[]> {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: 'terceirao_combos' },
    });

    if (setting?.value) {
      const parsed = JSON.parse(setting.value);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Erro ao buscar combos do Terceirão do banco:', error);
  }

  return DEFAULT_COMBOS;
}

export async function getTerceiraoItems(): Promise<TerceiraoProductItem[]> {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: 'terceirao_items' },
    });

    if (setting?.value) {
      const parsed = JSON.parse(setting.value);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Erro ao buscar itens do Terceirão do banco:', error);
  }

  return DEFAULT_TERCEIRAO_ITEMS;
}
