import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const nome = searchParams.get('nome');
  const produtos = await prisma.produto.findMany({
    where: nome ? { nome: { contains: nome, mode: 'insensitive' } } : {},
    orderBy: { dataCriacao: 'desc' },
  });
  return NextResponse.json(produtos);
}

export async function POST(request: Request) {
  const data = await request.json();
  const produto = await prisma.produto.create({ data });
  return NextResponse.json(produto);
}
