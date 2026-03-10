import { Cliente } from '@/types';

export function ClienteList({ clientes, onEdit, onDelete }: {
  clientes: Cliente[];
  onEdit: (cliente: Cliente) => void;
  onDelete: (cliente: Cliente) => void;
}) {
  // ...lista de clientes com busca, editar, excluir...
  return null;
}
