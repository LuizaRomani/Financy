import { Page } from "../../components/Page"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { useMemo, useState } from "react"
import { useQuery } from "@apollo/client/react"
import { LIST_TRANSACTIONS } from "../../lib/graphql/queries/Transactions"
import { LIST_CATEGORIES } from "../../lib/graphql/queries/Categories"
import { NewTransactionDialog } from "./components/NewTransactionDialog"
import { EditTransactionDialog } from "./components/EditTransactionDialog"
import { DeleteTransactionDialog } from "./components/DeleteTransactionDialog"

export function TransactionsPage() {
  const { data: txData, loading: txLoading } = useQuery<any>(LIST_TRANSACTIONS)
  const { data: catsData } = useQuery<any>(LIST_CATEGORIES)

  const transactions = txData?.listTransactions || []
  const categories = catsData?.listCategories || []

  const [newOpen, setNewOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selectedTx, setSelectedTx] = useState<any | null>(null)

  const txRows = useMemo(() => {
    return transactions.map((t: any) => {
      const cat = categories.find((c: any) => c.id === t.categoryId)
      return {
        ...t,
        categoryName: cat?.name || "-",
        categoryColor: cat?.color || "bg-gray-100 text-gray-700",
        typeLabel: t.type === "INCOME" ? "Entrada" : "Despesa",
        typeColor: t.type === "INCOME" ? "text-emerald-600" : "text-red-600",
      }
    })
  }, [transactions, categories])

  return (
    <Page>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Transações</h1>
          <p className="text-sm text-gray-500">Gerencie todas as suas transações financeiras</p>
        </div>
        <Button className="text-white rounded-lg px-4 hover:bg-brand-dark" onClick={() => setNewOpen(true)}>
          + Nova transação
        </Button>
      </div>

      {/* Filtros (kept simple) */}
      <div className="mb-8 grid gap-4 md:grid-cols-[2fr,1fr,1fr,1fr] bg-white p-6 rounded-lg border border-gray-200">
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">Buscar</label>
          <Input placeholder="Buscar por descrição" className="h-10 text-sm placeholder:text-gray-400" />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">Tipo</label>
          <select defaultValue="todos" className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option value="todos">Todos</option>
            <option value="entrada">Entrada</option>
            <option value="saida">Saída</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">Categoria</label>
          <select defaultValue="todas" className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option value="todas">Todas</option>
            {categories.map((c: any) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">Período</label>
          <select defaultValue="nov-2025" className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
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
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">DESCRIÇÃO</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">DATA</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">CATEGORIA</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">TIPO</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">VALOR</th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">AÇÕES</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {txLoading ? (
              <tr><td colSpan={6} className="px-6 py-4 text-sm text-gray-500">Carregando...</td></tr>
            ) : txRows.length === 0 ? (
              <tr><td colSpan={6} className="px-6 py-4 text-sm text-gray-500">Nenhuma transação encontrada</td></tr>
            ) : (
              txRows.map((tx: any) => (
                <tr key={tx.id}>
                  <td className="whitespace-nowrap px-6 py-3 text-sm text-gray-800">{tx.description || '—'}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-500">{new Date(tx.createdAt).toLocaleDateString()}</td>
                  <td className="whitespace-nowrap px-4 py-3"><span className={`rounded-full px-3 py-1 text-[11px] font-medium ${tx.categoryColor}`}>{tx.categoryName}</span></td>
                  <td className="whitespace-nowrap px-4 py-3"><span className={`text-xs font-medium ${tx.typeColor}`}>{tx.typeLabel}</span></td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold text-gray-800">R$ {Number(tx.amount).toFixed(2)}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right text-xs text-gray-400">
                    <div className="inline-flex gap-2">
                      <button onClick={() => { setSelectedTx(tx); setEditOpen(true); }} className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50">✏️</button>
                      <button onClick={() => { setSelectedTx(tx); setDeleteOpen(true); }} className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50">🗑</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 bg-white px-4 py-3">
          <span>1 a {txRows.length} | {txRows.length} resultados</span>
          <div className="flex items-center gap-1">
            <button className="h-7 w-7 rounded border border-gray-200 text-gray-500 hover:bg-gray-50">{"<"}</button>
            <button className="h-7 w-7 rounded bg-emerald-600 text-white">1</button>
            <button className="h-7 w-7 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">2</button>
            <button className="h-7 w-7 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">3</button>
            <button className="h-7 w-7 rounded border border-gray-200 text-gray-500 hover:bg-gray-50">{">"}</button>
          </div>
        </div>
      </div>

      <NewTransactionDialog open={newOpen} onOpenChange={setNewOpen} />
      <EditTransactionDialog open={editOpen} onOpenChange={setEditOpen} transaction={selectedTx} />
      <DeleteTransactionDialog open={deleteOpen} onOpenChange={setDeleteOpen} transaction={selectedTx} />
    </Page>
  )
}

