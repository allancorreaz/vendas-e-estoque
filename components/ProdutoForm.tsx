import { Produto } from '@/types';
import { useState } from 'react';

export function ProdutoForm({ produto, onSubmit }: {
  produto?: Produto;
  onSubmit: (data: Partial<Produto>) => void;
}) {
  const [nome, setNome] = useState(produto?.nome || '');
  const [preco, setPreco] = useState(produto?.preco || 0);
  const [estoque, setEstoque] = useState(produto?.estoqueAtual || 0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({ nome, preco, estoqueAtual: estoque });
  }

  return (
    <form className="space-y-6 animate-fadeInBody bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto border border-[#a8edea]" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-center mb-6 text-[#ff6f61]">Cadastrar Novo Produto</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 font-semibold text-[#4f46e5]">Nome do Produto</label>
          <input className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition" type="text" value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex: Bolo de Chocolate" required />
        </div>
        <div>
          <label className="block mb-2 font-semibold text-[#4f46e5]">Preço</label>
          <input className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition" type="number" step="0.01" value={preco} onChange={e => setPreco(Number(e.target.value))} placeholder="Ex: 12.50" required />
        </div>
        <div>
          <label className="block mb-2 font-semibold text-[#4f46e5]">Estoque Inicial</label>
          <input className="w-full px-4 py-2 border-2 border-[#a8edea] rounded-lg focus:border-[#ff6f61] transition" type="number" value={estoque} onChange={e => setEstoque(Number(e.target.value))} placeholder="Ex: 10" required />
        </div>
      </div>
      <button className="button w-full mt-6 text-lg fade-glow" type="submit">Cadastrar Produto</button>
    </form>
  );
}
