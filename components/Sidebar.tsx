import Link from 'next/link';

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 sidebar flex flex-col animate-fadeInSidebar">
      <div className="p-6 text-xl font-bold border-b border-white">Controle de Vendas</div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          <li><Link href="/">Dashboard</Link></li>
          <li><Link href="/venda">Nova Venda</Link></li>
          <li><Link href="/produtos">Produtos</Link></li>
          <li><Link href="/produtos/cadastro"><span style={{color:'#fff'}}>Cadastrar Produto</span></Link></li>
          <li><Link href="/clientes">Clientes</Link></li>
          <li><Link href="/relatorios">Relatórios</Link></li>
          <li><Link href="/privacidade">Privacidade</Link></li>
          <li><Link href="/termos">Termos</Link></li>
          <li><Link href="/cookies">Cookies</Link></li>
        </ul>
      </nav>
    </aside>
  );
}
