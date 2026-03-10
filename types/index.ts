// Tipos globais do sistema

export type Produto = {
  id: string;
  nome: string;
  preco: number;
  estoqueAtual: number;
  codigo?: string;
  dataCriacao: Date;
};

export type Cliente = {
  id: string;
  nome: string;
  telefone: string;
  observacao?: string;
  dataCriacao: Date;
};

export type Venda = {
  id: string;
  clienteId?: string;
  valorTotal: number;
  formaPagamento: 'PIX' | 'CartaoCredito' | 'CartaoDebito' | 'Dinheiro';
  valorRecebido?: number;
  troco?: number;
  tipoTroco?: 'dinheiro' | 'pix';
  dataVenda: Date;
};

export type ItemVenda = {
  id: string;
  vendaId: string;
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
};
