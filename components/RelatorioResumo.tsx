import { Venda } from '@/types';

export function RelatorioResumo({ relatorio }: {
  relatorio: {
    totalPorForma: Record<string, number>;
    totalGeral: number;
    numeroVendas: number;
    ticketMedio: number;
    vendas: Array<{ id: number; cliente: string; valor: number; data: string; observacao?: string; }>; // Adiciona histórico
    produtos: Array<{ id: number; nome: string; preco: number; estoque: number; dataCadastro: string; categoria?: string; descricao?: string; }>; // Adiciona produtos
  };
}) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-bold mb-2">Resumo</h2>
        <div>Total Geral: <b>R$ {relatorio.totalGeral.toFixed(2)}</b></div>
        <div>Número de vendas: <b>{relatorio.numeroVendas}</b></div>
        <div>Ticket médio: <b>R$ {relatorio.ticketMedio.toFixed(2)}</b></div>
      </div>
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-bold mb-2">Histórico de Vendas</h2>
        <ul>
          {relatorio.vendas.map(v => (
            <li key={v.id}>
              Venda #{v.id} - Cliente: {v.cliente} - Valor: R$ {v.valor.toFixed(2)} - Data: {new Date(v.data).toLocaleString()}<br />
              {v.observacao && <span>Observação: {v.observacao}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-bold mb-2">Produtos Cadastrados</h2>
        <ul>
          {relatorio.produtos.map(p => (
            <li key={p.id}>
              Produto: {p.nome} - Preço: R$ {p.preco.toFixed(2)} - Estoque: {p.estoque} - Cadastro: {new Date(p.dataCadastro).toLocaleString()}<br />
              {p.categoria && <span>Categoria: {p.categoria} | </span>}
              {p.descricao && <span>Descrição: {p.descricao}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
