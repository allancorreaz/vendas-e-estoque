export function ExportReport({ relatorio }: { relatorio: any }) {
  function exportar(tipo: 'pdf' | 'excel') {
    // Aqui pode implementar exportação real
    alert(`Exportando relatório em ${tipo.toUpperCase()}...`);
  }

  return (
    <div className="flex gap-2 mt-4">
      <button className="button" onClick={() => exportar('pdf')}>Exportar PDF</button>
      <button className="button" onClick={() => exportar('excel')}>Exportar Excel</button>
    </div>
  );
}
