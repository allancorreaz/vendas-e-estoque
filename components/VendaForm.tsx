import { Venda, ItemVenda } from '@/types';
import { useState } from 'react';

export function VendaForm({ venda, itens, onSubmit }: {
  venda?: Venda;
  itens: ItemVenda[];
  onSubmit: (data: { venda: Partial<Venda>; itens: ItemVenda[] }) => void;
}) {
  const [clienteId, setClienteId] = useState('');
  const [dataVenda, setDataVenda] = useState('');
  const [itensVenda, setItensVenda] = useState<ItemVenda[]>([]);
  const [produtoId, setProdutoId] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [observacao, setObservacao] = useState('');

  function adicionarItem() {
    setItensVenda([...itensVenda, { produtoId, quantidade } as ItemVenda]);
    setProdutoId('');
    setQuantidade(1);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const dataVendaDate = dataVenda ? new Date(dataVenda) : undefined;
    onSubmit({ venda: { clienteId, dataVenda: dataVendaDate }, itens: itensVenda });
  }

  return (
    <form className="animate-fadeInBody bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto border border-[#a8edea] flex flex-col gap-6" onSubmit={handleSubmit}>
      <h2 className="text-3xl font-extrabold text-center mb-4 text-[#ff6f61]">Nova Venda</h2>
      <div className="flex flex-col gap-2">
        <label className="font-semibold text-[#4f46e5]">Cliente</label>
        <input className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition placeholder:text-[#888]" type="text" value={clienteId} onChange={e => setClienteId(e.target.value)} placeholder="ID do cliente" required />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-semibold text-[#4f46e5]">Data da Venda</label>
        <input className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition placeholder:text-[#888]" type="datetime-local" value={dataVenda} onChange={e => setDataVenda(e.target.value)} required />
      </div>
      <div className="flex flex-col gap-2 md:flex-row md:gap-4">
        <div className="flex-1 flex flex-col gap-2">
          <label className="font-semibold text-[#4f46e5]">Produto</label>
          <input className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition placeholder:text-[#888]" type="text" value={produtoId} onChange={e => setProdutoId(e.target.value)} placeholder="ID ou nome do produto" required />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <label className="font-semibold text-[#4f46e5]">Quantidade</label>
          <input className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition placeholder:text-[#888]" type="number" value={quantidade} min={1} onChange={e => setQuantidade(Number(e.target.value))} required />
        </div>
        <button type="button" className="button fade-glow mt-6 md:mt-8 md:w-auto md:self-end md:px-6 md:py-2" onClick={adicionarItem}>Adicionar Item</button>
      </div>
      <ul className="mt-2">
        {itensVenda.length === 0 && (
          <li className="text-[#888] italic">Nenhum item adicionado</li>
        )}
        {itensVenda.map((item, idx) => (
          <li key={idx} className="bg-[#a8edea] text-[#4f46e5] font-semibold rounded-lg mb-2 px-4 py-2 shadow fade-glow flex items-center justify-between">
            <span>Produto: {item.produtoId} | Quantidade: {item.quantidade}</span>
            <button type="button" className="ml-2 text-[#ff6f61] font-bold hover:underline" onClick={() => setItensVenda(itensVenda.filter((_, i) => i !== idx))}>Remover</button>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2">
        <label className="font-semibold text-[#4f46e5]">Observação</label>
        <textarea className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition min-h-[80px] placeholder:text-[#888]" value={observacao} onChange={e => setObservacao(e.target.value)} placeholder="Detalhe especial, pedido personalizado, etc." />
      </div>
      <button className="button w-full mt-6 text-lg fade-glow" type="submit">Finalizar Venda</button>
    </form>
  );
}
