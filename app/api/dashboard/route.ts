import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Venda } from '@/types';

export async function GET(request: Request) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const vendas = await prisma.venda.findMany({
    where: {
      dataVenda: {
        gte: hoje,
      },
    },
    include: {
      itensVenda: true,
      cliente: true,
    },
    orderBy: { dataVenda: 'desc' },
  });

  const produtosBaixoEstoque = await prisma.produto.findMany({
    where: { estoqueAtual: { lt: 5 } },
    orderBy: { estoqueAtual: 'asc' },
  });

  const faturamentoTotal = vendas.reduce((acc: number, venda: Venda) => acc + venda.valorTotal, 0);

  return NextResponse.json({
    faturamentoTotal,
    quantidadeVendas: vendas.length,
    produtosBaixoEstoque,
    ultimasVendas: vendas.slice(0, 5),
  });
}
