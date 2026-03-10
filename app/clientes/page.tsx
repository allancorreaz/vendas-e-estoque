import { useEffect, useState } from 'react';
import { ClienteList } from '@/components/ClienteList';

export default function ClientesPage() {
  const [clientes, setClientes] = useState<any[]>([]);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    fetch(`/api/clientes?nome=${busca}`)
      .then(res => res.json())
      .then(setClientes);
  }, [busca]);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Clientes</h1>
      <input
        className="border p-2 mb-4 w-full"
        placeholder="Buscar cliente"
        value={busca}
        onChange={e => setBusca(e.target.value)}
      />
      <ClienteList clientes={clientes} onEdit={() => {}} onDelete={() => {}} />
    </div>
  );
}