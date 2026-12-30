import './globals.css';
import { Sidebar } from '@/components/Sidebar';
import { CookieBanner } from '@/components/CookieBanner';

export const metadata = {
  title: 'Controle de Vendas',
  description: 'Sistema simples para pequenos comércios',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className="bg-gray-100 min-h-screen">
        <Sidebar />
        <main className="ml-64 p-4">{children}</main>
        <CookieBanner />
      </body>
    </html>
  );
}
