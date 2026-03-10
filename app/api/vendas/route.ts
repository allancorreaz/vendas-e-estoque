import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const data = await request.json();
  // Finaliza venda, atualiza estoque
  const venda = await prisma.venda.create({
    data: {
      ...data,
      itensVenda: {
        create: data.itensVenda.map((item: any) => ({
          ...item,
        })),
      },
    },
    include: { itensVenda: true },
  });

  // Atualiza estoque dos produtos
  for (const item of data.itensVenda) {
    await prisma.produto.update({
      where: { id: item.produtoId },
      data: { estoqueAtual: { decrement: item.quantidade } },
    });
  }

  return NextResponse.json(venda);
}
