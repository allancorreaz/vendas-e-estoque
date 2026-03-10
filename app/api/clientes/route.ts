import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const nome = searchParams.get('nome');
  const clientes = await prisma.cliente.findMany({
    where: nome ? { nome: { contains: nome, mode: 'insensitive' } } : {},
    orderBy: { dataCriacao: 'desc' },
  });
  return NextResponse.json(clientes);
}

export async function POST(request: Request) {
  const data = await request.json();
  const cliente = await prisma.cliente.create({ data });
  return NextResponse.json(cliente);
}
