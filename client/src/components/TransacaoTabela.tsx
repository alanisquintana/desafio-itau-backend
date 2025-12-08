import { memo } from "react"

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"

import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert"

import { Skeleton } from "@/components/ui/skeleton"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Trash2 } from "lucide-react"

import { useTransacoes, type SortOrder } from "../hooks/useTransacaoTabela"
import { formatValor, formatData } from "../utils/formatters"
import { COLUMNS, ROWS_PER_PAGE_OPTIONS, ARROW_COLOR, ARROW_CLASS } from "../utils/constants"

const TABLE_COLUMNS = [...COLUMNS, { label: 'Ações' }]

const SortIcon = ({ sortOrder, isActive }: { sortOrder: SortOrder; isActive: boolean }) => {
  if (!isActive) return <ArrowUpDown className={ARROW_CLASS} style={ARROW_COLOR} />
  if (sortOrder === 'asc') return <ArrowDown className={ARROW_CLASS} style={ARROW_COLOR} />
  if (sortOrder === 'desc') return <ArrowUp className={ARROW_CLASS} style={ARROW_COLOR} />
  return <ArrowUpDown className={ARROW_CLASS} style={ARROW_COLOR} />
}

function TransacaoTabelaComponent() {
  const {
    transactions,
    loading,
    error,
    page,
    rowsPerPage,
    sortOrder,
    sortField,
    filterById,
    filterDataInicio,
    filterDataFim,
    paginatedTransactions,
    totalPages,
    handleChangePage,
    handleChangeRowsPerPage,
    handleSort,
    handleFilterChange,
    handleFilterDataInicioChange,
    handleFilterDataFimChange,
    handleDelete,
  } = useTransacoes()

  if (loading) {
    return (
      <div className="flex flex-col gap-2 p-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-8 w-full" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Erro</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  if (!transactions.length) {
    return (
      <Alert>
        <AlertTitle>Nenhuma transação encontrada</AlertTitle>
        <AlertDescription>
          Não há registros de transações disponíveis.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <>
      <Card className="p-4 w-full mb-4">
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
              onChange={(e) => handleFilterChange(e.target.value)}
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
              onChange={(e) => handleFilterDataInicioChange(e.target.value)}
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
              onChange={(e) => handleFilterDataFimChange(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm text-white w-full transition-colors outline-none"
            />
          </div>
        </div>
      </Card>
      <Card className="p-4 w-full">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {TABLE_COLUMNS.map((col) => {
                const fieldMap = { 'Id': 'id', 'Valor': 'valor', 'Data': 'dataHora' } as const
                const field = fieldMap[col.label as keyof typeof fieldMap]
                
                return (
                  <TableHead key={col.label} className="transacao-tabela-th">
                    {field ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort(field)}
                        className="h-8 px-2 flex items-center gap-1 hover:[color:var(--laranja-itau)] transition-colors"
                      >
                        {col.label}
                        <SortIcon 
                          sortOrder={sortOrder} 
                          isActive={sortField === field}
                        />
                      </Button>
                    ) : (
                      col.label
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedTransactions.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell>{tx.id}</TableCell>
                <TableCell>{formatValor(tx.valor)}</TableCell>
                <TableCell>{formatData(tx.dataHora)}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(tx.id)}
                    className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-400 transition-colors"
                    aria-label="Deletar transação"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleChangePage(page - 1)}
            disabled={page === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleChangePage(page + 1)}
            disabled={page >= totalPages - 1}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            Página {page + 1} de {totalPages}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="rows" className="text-sm text-muted-foreground">
            Linhas por página:
          </label>
          <select
            id="rows"
            value={rowsPerPage}
            onChange={handleChangeRowsPerPage}
            className="border rounded-md px-2 py-1 text-sm"
          >
            {ROWS_PER_PAGE_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>
    </Card>
    </>
  )
}

const TransacaoTabela = memo(TransacaoTabelaComponent)
export default TransacaoTabela
