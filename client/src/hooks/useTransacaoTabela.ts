import { useEffect, useState, useMemo } from "react"
import type { Transacao } from "../types/TransacaoType"
import { DEFAULT_ROWS_PER_PAGE } from "../utils/constants"

export type SortOrder = 'asc' | 'desc' | null
export type SortField = 'id' | 'valor' | 'dataHora' | null

export const useTransacoes = () => {
  const apiUrl = import.meta.env.VITE_API_URL
  const [transactions, setTransactions] = useState<Transacao[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE)
  const [sortOrder, setSortOrder] = useState<SortOrder>(null)
  const [sortField, setSortField] = useState<SortField>(null)
  const [filterById, setFilterById] = useState<string>('')
  const [filterDataInicio, setFilterDataInicio] = useState<string>('')
  const [filterDataFim, setFilterDataFim] = useState<string>('')

  const fetchTransacoes = () => {
    setLoading(true)
    setError(null)
    fetch(`${apiUrl}/transacao`)
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao buscar transações")
        return res.json()
      })
      .then((data: Transacao[]) => setTransactions(data))
      .catch((err) => {
        setError(err.message || "Erro desconhecido ao buscar transações")
        setTransactions([])
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchTransacoes()
  }, [apiUrl])

  const handleChangePage = (newPage: number) => {
    const maxPage = Math.ceil(transactions.length / rowsPerPage) - 1
    setPage(Math.min(Math.max(newPage, 0), maxPage))
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const handleSort = (field: 'id' | 'valor' | 'dataHora') => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
    setPage(0)
  }

  const handleFilterChange = (value: string) => {
    setFilterById(value)
    setPage(0)
  }

  const handleFilterDataInicioChange = (value: string) => {
    setFilterDataInicio(value)
    setPage(0)
  }

  const handleFilterDataFimChange = (value: string) => {
    setFilterDataFim(value)
    setPage(0)
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${apiUrl}/transacao`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: id }),
      })
      
      if (!response.ok) throw new Error('Erro ao deletar transação')
      
      setTransactions(prev => prev.filter(tx => tx.id !== id))
      
      const newTotalPages = Math.ceil((transactions.length - 1) / rowsPerPage)
      if (page >= newTotalPages && page > 0) {
        setPage(page - 1)
      }
    } catch (err) {
      console.error('Erro ao deletar:', err)
      alert('Erro ao deletar transação')
    }
  }

  const filteredTransactions = useMemo(() => {
    let filtered = transactions

    if (filterById) {
      filtered = filtered.filter(tx => 
        tx.id.toString().includes(filterById)
      )
    }

    if (filterDataInicio) {
      const dataInicio = new Date(filterDataInicio)
      filtered = filtered.filter(tx => 
        new Date(tx.dataHora) >= dataInicio
      )
    }

    if (filterDataFim) {
      const dataFim = new Date(filterDataFim)
      filtered = filtered.filter(tx => 
        new Date(tx.dataHora) <= dataFim
      )
    }

    return filtered
  }, [transactions, filterById, filterDataInicio, filterDataFim])

  const sortedTransactions = useMemo(() => {
    const dataToSort = filteredTransactions
    if (!sortOrder || !sortField) return dataToSort
    return [...dataToSort].sort((a, b) => {
      if (sortField === 'dataHora') {
        const aTime = new Date(a.dataHora).getTime()
        const bTime = new Date(b.dataHora).getTime()
        return sortOrder === 'asc' ? aTime - bTime : bTime - aTime
      }
      
      const aVal = sortField === 'id' ? a.id : a.valor
      const bVal = sortField === 'id' ? b.id : b.valor
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal
    })
  }, [filteredTransactions, sortOrder, sortField])

  const paginatedTransactions = useMemo(() => 
    sortedTransactions.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [sortedTransactions, page, rowsPerPage]
  )

  const totalPages = useMemo(() => 
    Math.ceil(sortedTransactions.length / rowsPerPage),
    [sortedTransactions.length, rowsPerPage]
  )

  const addTransacao = (novaTransacao: Transacao) => {
    setTransactions(prev => [novaTransacao, ...prev])
  }

  return {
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
    refetch: fetchTransacoes,
    addTransacao,
  }
}
