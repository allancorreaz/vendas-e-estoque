"use client";

import { useState } from 'react';
import { VendaForm } from '@/components/VendaForm';

export default function VendaPage() {
  // Lógica de PDV simples
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Nova Venda</h1>
      <VendaForm venda={undefined} itens={[]} onSubmit={() => {}} />
    </div>
  );
}