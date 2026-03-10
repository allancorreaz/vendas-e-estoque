"use client";
import { useEffect, useState } from 'react';
import { ProdutoList } from '@/components/ProdutoList';

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<any[]>([]);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    fetch(`/api/produtos?nome=${busca}`)
      .then(res => res.json())
      .then(setProdutos);
  }, [busca]);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Produtos</h1>
      <input
        className="border p-2 mb-4 w-full"
        placeholder="Buscar produto"
        value={busca}
        onChange={e => setBusca(e.target.value)}
      />
      <ProdutoList produtos={produtos} onEdit={() => {}} onDelete={() => {}} />
    </div>
  );
}