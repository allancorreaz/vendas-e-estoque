"use client";
import { Sidebar } from '@/components/Sidebar';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<any>(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(setDashboard);
  }, []);

  if (!dashboard) return <div>Carregando...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="mb-4">Faturamento total do dia: <b>R$ {dashboard.faturamentoTotal.toFixed(2)}</b></div>
      <div className="mb-4">Quantidade de vendas do dia: <b>{dashboard.quantidadeVendas}</b></div>
      <div className="mb-4">
        <h2 className="font-semibold">Produtos com estoque baixo:</h2>
        <ul>
          {dashboard.produtosBaixoEstoque.map((p: any) => (
            <li key={p.id}>{p.nome} (Estoque: {p.estoqueAtual})</li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="font-semibold">Últimas vendas:</h2>
        <ul>
          {dashboard.ultimasVendas.map((v: any) => (
            <li key={v.id}>Venda #{v.id} - R$ {v.valorTotal.toFixed(2)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}