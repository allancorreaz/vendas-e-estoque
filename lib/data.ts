import { prisma } from '@/lib/prisma';

export async function getProdutos(nome?: string) {
  return await prisma.produto.findMany({
    where: nome ? { nome: { contains: nome, mode: 'insensitive' } } : {},
    orderBy: { dataCriacao: 'desc' },
  });
}

export async function getClientes(nome?: string) {
  return await prisma.cliente.findMany({
    where: nome ? { nome: { contains: nome, mode: 'insensitive' } } : {},
    orderBy: { dataCriacao: 'desc' },
  });
}

export async function getDashboard() {
  // ...existing code...
}

export async function getRelatorios(dataInicio?: string, dataFim?: string) {
  // ...existing code...
}
