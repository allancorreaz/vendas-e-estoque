import { useEffect, useState } from 'react';
import { Bar, Pie } from 'react-chartjs-2';

export function DashboardCharts() {
  const [dados, setDados] = useState<any>(null);

  useEffect(() => {
    fetch('/api/relatorios/dashboard')
      .then(res => res.json())
      .then(setDados);
  }, []);

  if (!dados) return <div className="loading">Carregando gráficos...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-bold mb-2">Vendas por Dia</h2>
        <Bar data={dados.vendasPorDia} />
      </div>
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-bold mb-2">Produtos Mais Vendidos</h2>
        <Pie data={dados.produtosMaisVendidos} />
      </div>
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-bold mb-2">Faturamento Mensal</h2>
        <Bar data={dados.faturamentoMensal} />
      </div>
    </div>
  );
}
