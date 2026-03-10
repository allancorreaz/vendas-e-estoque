import { useState } from 'react';

export function ClienteForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [preferencias, setPreferencias] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({ nome, telefone, preferencias });
  }

  return (
    <form className="space-y-4 animate-fadeInBody" onSubmit={handleSubmit}>
      <div>
        <label className="block mb-1 font-semibold">Nome</label>
        <input className="w-full" type="text" value={nome} onChange={e => setNome(e.target.value)} required />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Telefone</label>
        <input className="w-full" type="text" value={telefone} onChange={e => setTelefone(e.target.value)} required />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Preferências</label>
        <textarea className="w-full" value={preferencias} onChange={e => setPreferencias(e.target.value)} placeholder="Ex: gosta de doces, sem lactose..." />
      </div>
      <button className="button w-full mt-2" type="submit">Cadastrar Cliente</button>
    </form>
  );
}
