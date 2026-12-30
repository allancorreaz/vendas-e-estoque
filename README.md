# Controle de Vendas para Pequenos Comércios

**Status: em desenvolvimento/estudo, sem publicação comercial.** Privacidade, termos e cookies estão nas rotas `/privacidade`, `/termos` e `/cookies` do app.

Este projeto é um sistema web completo para controle de produtos, estoque, clientes e vendas, ideal para pequenos comércios e negócios familiares.

## Stack
- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Prisma ORM
- SQLite (preparado para PostgreSQL)
- API Routes Next.js
- Deploy na Vercel
- Chart.js para gráficos

## Funcionalidades Detalhadas

### Dashboard
- Gráficos de vendas por dia, produtos mais vendidos e faturamento mensal
- Destaque de produtos recém-cadastrados e promoções
- Controle de metas de vendas

### Cadastro de Produtos
- Campos: nome, preço, estoque, categoria, descrição
- Busca inteligente por nome, categoria
- Destaque de novidades

### Cadastro de Clientes
- Campos: nome, telefone, preferências
- Histórico de compras

### Registro de Vendas
- Campos: cliente, data/hora, itens, observação
- Sugestão automática de produtos para clientes
- Área de comentários/observações
- Notificações de vendas acima da média

### Relatórios
- Filtros por data/hora, cliente, categoria
- Histórico de vendas e produtos cadastrados
- Exportação de relatórios em PDF e Excel
- Visualização de ticket médio, total por forma de pagamento

### Notificações
- Alerta automático para estoque baixo
- Feedback visual e animações

### Busca Inteligente
- Filtre vendas/produtos por nome, data, categoria ou cliente

### Controle de Metas
- Defina metas de vendas e acompanhe progresso

### Área de Comentários
- Registre observações sobre vendas ou produtos

## Estrutura de Pastas
- /app
- /components
- /lib
- /prisma
- /types
- /app/api

## Como rodar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Configure o banco de dados:
   - Copie `.env.example` para `.env`.
   - Por padrão, usa SQLite. Para PostgreSQL, altere a variável `DATABASE_URL`.
3. Rode as migrations:
   ```bash
   npx prisma migrate dev
   ```
4. (Opcional) Rode o seed:
   ```bash
   npx ts-node prisma/seed.ts
   ```
5. Inicie o servidor:
   ```bash
   npm run dev
   ```

## Deploy

Pronto para deploy na Vercel. Basta conectar o repositório e configurar as variáveis de ambiente.

## Observações
- Código organizado e tipado
- Componentes reutilizáveis
- Server Components quando possível
- Animações e feedback visual
- Relatórios detalhados e exportáveis
- Dashboard com gráficos
- Busca e filtros inteligentes
- Controle de metas
- Notificações automáticas

## Histórico de Implementações
- DashboardCharts: gráficos de vendas, produtos e faturamento
- Notification: alertas visuais para vendas e estoque
- MetaControl: controle de metas de vendas
- ClienteForm: cadastro completo de clientes
- ExportReport: exportação de relatórios
- ProdutoForm e VendaForm: campos completos e criativos
- RelatorioResumo: histórico detalhado de vendas e produtos

---

Este sistema foi pensado para ajudar você e sua mãe a inovar, controlar e crescer o negócio, com recursos modernos, visual atraente e facilidade de uso.
