import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus } from "lucide-react"

interface CriarTransacaoProps {
  onTransacaoCriada?: () => void
}

function CriarTransacao({ onTransacaoCriada }: CriarTransacaoProps) {
  const apiUrl = import.meta.env.VITE_API_URL
  const [valor, setValor] = useState("")
  const [valorFormatado, setValorFormatado] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const formatarMoeda = (value: string) => {
    const apenasNumeros = value.replace(/\D/g, '')
    
    const numero = parseFloat(apenasNumeros) / 100
    
    return numero.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  }

  const handleValorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value
    const apenasNumeros = inputValue.replace(/\D/g, '')
    
    const numero = parseFloat(apenasNumeros) / 100
    setValor(numero.toString())
    
    setValorFormatado(formatarMoeda(inputValue))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const dataHoraISO = new Date().toISOString()

      const response = await fetch(`${apiUrl}/transacao`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          valor: parseFloat(valor),
          dataHora: dataHoraISO,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Erro ao criar transação")
      }

      setSuccess(true)
      setValor("")
      setValorFormatado("")
      
      if (onTransacaoCriada) {
        onTransacaoCriada()
      }

      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar transação")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-4 w-full h-fit">
      <h2 className="text-lg font-semibold text-white mb-4">Nova Transação</h2>
      
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="mb-4 bg-green-50 text-green-900 border-green-200">
          <AlertDescription>Transação criada com sucesso!</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="valor" className="text-sm font-medium text-white mb-2 block">
            Valor: <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white text-sm">
              R$
            </span>
            <input
              id="valor"
              type="text"
              value={valorFormatado}
              onChange={handleValorChange}
              placeholder="0,00"
              required
              className="border rounded-md px-3 py-2 pl-10 text-sm text-white w-full transition-colors outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={loading || !valor || parseFloat(valor) <= 0}
            className="flex items-center gap-2 bg-[var(--azul-itau)] hover:bg-[var(--azul-itau-escuro)] text-white transition-colors"
          >
            <Plus className="h-4 w-4" />
            {loading ? "Criando..." : "Criar Transação"}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default CriarTransacao
