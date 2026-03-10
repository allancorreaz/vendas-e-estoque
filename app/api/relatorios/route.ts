import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Venda } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dataInicio = searchParams.get('dataInicio');
  const dataFim = searchParams.get('dataFim');

  const filtro: any = {};
  if (dataInicio && dataFim) {
    filtro.dataVenda = {
      gte: new Date(dataInicio),
      lte: new Date(dataFim),
    };
  }

  const vendas = await prisma.venda.findMany({
    where: filtro,
    include: { itensVenda: true },
  });

  const totalPorForma = {
    PIX: 0,
    CartaoCredito: 0,
    CartaoDebito: 0,
    Dinheiro: 0,
  };
  let totalGeral = 0;
  vendas.forEach((venda: Venda) => {
    totalPorForma[venda.formaPagamento as keyof typeof totalPorForma] += venda.valorTotal;
    totalGeral += venda.valorTotal;
  });

  const ticketMedio = vendas.length > 0 ? totalGeral / vendas.length : 0;

  return NextResponse.json({
    totalPorForma,
    totalGeral,
    numeroVendas: vendas.length,
    ticketMedio,
  });
}
