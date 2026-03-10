import { Produto } from '@/types';

export const seedProdutos: Produto[] = [
  {
    id: '1',
    nome: 'Doritos',
    preco: 7.5,
    estoqueAtual: 20,
    codigo: 'DOR123',
    dataCriacao: new Date(),
  },
  {
    id: '2',
    nome: 'Coca-Cola',
    preco: 5.0,
    estoqueAtual: 30,
    codigo: 'COCA456',
    dataCriacao: new Date(),
  },
  {
    id: '3',
    nome: 'Biscoito',
    preco: 2.5,
    estoqueAtual: 50,
    codigo: 'BIS789',
    dataCriacao: new Date(),
  },
];
