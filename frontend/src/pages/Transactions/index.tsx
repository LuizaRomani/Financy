import { Page } from "../../components/Page"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"

export function TransactionsPage() {
  return (
    <Page>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Transações</h1>
          <p className="text-sm text-gray-500">
            Gerencie todas as suas transações financeiras
          </p>
        </div>
        <Button className="text-white rounded-lg px-4 hover:bg-brand-dark">
          + Nova transação
        </Button>
      </div>

      {/* Filtros */}
      <div className="mb-8 grid gap-4 md:grid-cols-[2fr,1fr,1fr,1fr] bg-white p-6 rounded-lg border border-gray-200">
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Buscar
          </label>
          <Input
            placeholder="Buscar por descrição"
            className="h-10 text-sm placeholder:text-gray-400"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Tipo
          </label>
          <select
            defaultValue="todos"
            className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="todos">Todos</option>
            <option value="entrada">Entrada</option>
            <option value="saida">Saída</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Categoria
          </label>
          <select
            defaultValue="todas"
            className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="todas">Todas</option>
            <option value="alimentacao">Alimentação</option>
            <option value="transporte">Transporte</option>
            <option value="mercado">Mercado</option>
            <option value="investimento">Investimento</option>
            <option value="utilidades">Utilidades</option>
            <option value="salario">Salário</option>
            <option value="entretenimento">Entretenimento</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Período
          </label>
          <select
            defaultValue="nov-2025"
            className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="nov-2025">Novembro / 2025</option>
            <option value="out-2025">Outubro / 2025</option>
            <option value="set-2025">Setembro / 2025</option>
          </select>
        </div>
      </div>

      {/* Tabela */}
      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-white">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                DESCRIÇÃO
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                DATA
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                CATEGORIA
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                TIPO
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                VALOR
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                AÇÕES
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {[
              {
                description: "Jantar no Restaurante",
                date: "30/11/25",
                category: "Alimentação",
                categoryColor: "bg-blue-50 text-blue-600",
                type: "Saída",
                typeColor: "text-red-500",
                amount: "- R$ 89,50",
              },
              {
                description: "Posto de Gasolina",
                date: "29/11/25",
                category: "Transporte",
                categoryColor: "bg-purple-50 text-purple-600",
                type: "Saída",
                typeColor: "text-red-500",
                amount: "- R$ 100,00",
              },
              {
                description: "Compras no Mercado",
                date: "28/11/25",
                category: "Mercado",
                categoryColor: "bg-orange-50 text-orange-600",
                type: "Saída",
                typeColor: "text-red-500",
                amount: "- R$ 156,80",
              },
              {
                description: "Retorno de Investimento",
                date: "26/11/25",
                category: "Investimento",
                categoryColor: "bg-green-50 text-green-600",
                type: "Entrada",
                typeColor: "text-emerald-600",
                amount: "+ R$ 340,25",
              },
              {
                description: "Aluguel",
                date: "26/11/25",
                category: "Utilidades",
                categoryColor: "bg-yellow-50 text-yellow-600",
                type: "Saída",
                typeColor: "text-red-500",
                amount: "- R$ 1.700,00",
              },
              {
                description: "Freelance",
                date: "24/11/25",
                category: "Salário",
                categoryColor: "bg-emerald-50 text-emerald-600",
                type: "Entrada",
                typeColor: "text-emerald-600",
                amount: "+ R$ 2.500,00",
              },
              {
                description: "Compras Jantar",
                date: "22/11/25",
                category: "Mercado",
                categoryColor: "bg-orange-50 text-orange-600",
                type: "Saída",
                typeColor: "text-red-500",
                amount: "- R$ 150,00",
              },
              {
                description: "Cinema",
                date: "18/12/25",
                category: "Entretenimento",
                categoryColor: "bg-pink-50 text-pink-600",
                type: "Saída",
                typeColor: "text-red-500",
                amount: "- R$ 88,00",
              },
            ].map((tx) => (
              <tr key={tx.description}>
                <td className="whitespace-nowrap px-6 py-3 text-sm text-gray-800">
                  {tx.description}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-500">
                  {tx.date}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-medium ${tx.categoryColor}`}
                  >
                    {tx.category}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className={`text-xs font-medium ${tx.typeColor}`}>
                    {tx.type}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold text-gray-800">
                  {tx.amount}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right text-xs text-gray-400">
                  {/* Action icons placeholders */}
                  <div className="inline-flex gap-2">
                    <button className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50">
                      ✏️
                    </button>
                    <button className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50">
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 bg-white px-4 py-3">
        <span>1 a 10 | 27 resultados</span>
        <div className="flex items-center gap-1">
          <button className="h-7 w-7 rounded border border-gray-200 text-gray-500 hover:bg-gray-50">
            {"<"}
          </button>
          <button className="h-7 w-7 rounded bg-emerald-600 text-white">
            1
          </button>
          <button className="h-7 w-7 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">
            2
          </button>
          <button className="h-7 w-7 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">
            3
          </button>
          <button className="h-7 w-7 rounded border border-gray-200 text-gray-500 hover:bg-gray-50">
            {">"}
          </button>
        </div>
      </div>
      </div>

      {/* Pagination */}
      
    </Page>
  )
}

