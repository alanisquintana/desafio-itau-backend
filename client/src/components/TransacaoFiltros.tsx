import { Card } from "@/components/ui/card"

interface TransacaoFiltrosProps {
  filterById: string
  filterDataInicio: string
  filterDataFim: string
  onFilterIdChange: (value: string) => void
  onFilterDataInicioChange: (value: string) => void
  onFilterDataFimChange: (value: string) => void
}

function TransacaoFiltros({
  filterById,
  filterDataInicio,
  filterDataFim,
  onFilterIdChange,
  onFilterDataInicioChange,
  onFilterDataFimChange,
}: TransacaoFiltrosProps) {
  return (
    <Card className="p-4 w-full h-fit">
      <h2 className="text-lg font-semibold text-white mb-4">Filtros</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="filter-id" className="text-sm font-medium text-white mb-2 block">
            ID da Transação:
          </label>
          <input
            id="filter-id"
            type="text"
            value={filterById}
            onChange={(e) => onFilterIdChange(e.target.value)}
            placeholder="Digite o ID"
            className="border rounded-md px-3 py-2 text-sm text-white w-full transition-colors outline-none"
          />
        </div>
        <div>
          <label htmlFor="filter-data-inicio" className="text-sm font-medium text-white mb-2 block">
            Data e Hora Inicial:
          </label>
          <input
            id="filter-data-inicio"
            type="datetime-local"
            value={filterDataInicio}
            onChange={(e) => onFilterDataInicioChange(e.target.value)}
            className="border rounded-md px-3 py-2 text-sm text-white w-full transition-colors outline-none"
          />
        </div>
        <div>
          <label htmlFor="filter-data-fim" className="text-sm font-medium text-white mb-2 block">
            Data e Hora Final:
          </label>
          <input
            id="filter-data-fim"
            type="datetime-local"
            value={filterDataFim}
            onChange={(e) => onFilterDataFimChange(e.target.value)}
            className="border rounded-md px-3 py-2 text-sm text-white w-full transition-colors outline-none"
          />
        </div>
      </div>
    </Card>
  )
}

export default TransacaoFiltros
