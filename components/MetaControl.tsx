import { useState } from 'react';

export function MetaControl({ metaAtual, onSetMeta }: { metaAtual: number; onSetMeta: (meta: number) => void }) {
  const [meta, setMeta] = useState(metaAtual);

  return (
    <div className="bg-white rounded shadow p-4 mt-6">
      <h2 className="text-lg font-bold mb-2">Meta de Vendas</h2>
      <input type="number" className="w-full mb-2" value={meta} onChange={e => setMeta(Number(e.target.value))} />
      <button className="button w-full" onClick={() => onSetMeta(meta)}>Salvar Meta</button>
    </div>
  );
}
