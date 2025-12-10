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

import TransacaoFiltros from "./TransacaoFiltros"
import CriarTransacao from "./CriarTransacao"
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
    addTransacao,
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

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <TransacaoFiltros
          filterById={filterById}
          filterDataInicio={filterDataInicio}
          filterDataFim={filterDataFim}
          onFilterIdChange={handleFilterChange}
          onFilterDataInicioChange={handleFilterDataInicioChange}
          onFilterDataFimChange={handleFilterDataFimChange}
        />
        <CriarTransacao onTransacaoCriada={addTransacao} />
      </div>
      <Card className="p-4 w-full">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <h2 className="text-lg font-semibold text-white mb-4">Transações</h2>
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
                        className="h-8 px-2 flex items-center gap-1 hover:[color:var(--azul-itau)] transition-colors"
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
            {paginatedTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={TABLE_COLUMNS.length} className="text-center text-muted-foreground py-8">
                  Nenhuma transação encontrada
                </TableCell>
              </TableRow>
            ) : (
              paginatedTransactions.map((tx) => (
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
              ))
            )}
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
