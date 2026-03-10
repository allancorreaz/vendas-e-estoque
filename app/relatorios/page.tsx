import { useEffect, useState } from 'react';
import { RelatorioResumo } from '@/components/RelatorioResumo';

export default function RelatoriosPage() {
  const [relatorio, setRelatorio] = useState<any>(null);
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  function buscar() {
    fetch(`/api/relatorios?dataInicio=${dataInicio}&dataFim=${dataFim}`)
      .then(res => res.json())
      .then(setRelatorio);
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Relatórios</h1>
      <div className="flex gap-2 mb-4">
        <input type="date" value={dataInicio} onChange={e => setDataInicio(e.target.value)} className="border p-2" />
        <input type="date" value={dataFim} onChange={e => setDataFim(e.target.value)} className="border p-2" />
        <button onClick={buscar} className="bg-blue-500 text-white px-4 py-2 rounded">Buscar</button>
      </div>
      {relatorio && <RelatorioResumo relatorio={relatorio} />}
    </div>
  );
}