"use client";
import { ProdutoForm } from '@/components/ProdutoForm';

export default function CadastroProdutoPage() {
  return (
    <div className="container">
      <h1 className="text-2xl font-bold mb-4">Cadastrar Produto</h1>
      <ProdutoForm onSubmit={() => {}} />
    </div>
  );
}
