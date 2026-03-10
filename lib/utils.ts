// Funções utilitárias para o sistema

export function calcularSubtotal(preco: number, quantidade: number): number {
  return preco * quantidade;
}

export function calcularTroco(valorRecebido: number, valorTotal: number): number {
  return valorRecebido - valorTotal;
}

export function ticketMedio(totalVendas: number, totalValor: number): number {
  return totalVendas > 0 ? totalValor / totalVendas : 0;
}
