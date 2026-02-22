import { Page } from "../../components/Page"
import { Button } from "../../components/ui/button"
import { Link } from "react-router-dom"
import { Wallet, CircleArrowUp, CircleArrowDown, ChevronRight, ArrowUpCircle, ArrowDownCircle, BriefcaseBusiness, CarFront, HeartPulse, PiggyBank, ShoppingCart, Ticket, Archive, Utensils, PawPrint, House, Gift, Dumbbell, BookOpen, BaggageClaim, Mailbox, ReceiptText } from "lucide-react"
import { useQuery } from "@apollo/client/react"
import { LIST_TRANSACTIONS } from "../../lib/graphql/queries/Transactions"
import { LIST_CATEGORIES } from "../../lib/graphql/queries/Categories"
import { useMemo, useState } from "react"
import { NewTransactionDialog } from "../Transactions/components/NewTransactionDialog"
import { formatCurrency } from "../../lib/utils"

const ICON_MAPPING: Record<string, any> = {
  briefcase: BriefcaseBusiness,
  car: CarFront,
  heart: HeartPulse,
  piggy: PiggyBank,
  shopping: ShoppingCart,
  ticket: Ticket,
  archive: Archive,
  utensils: Utensils,
  paw: PawPrint,
  house: House,
  gift: Gift,
  dumbbell: Dumbbell,
  book: BookOpen,
  baggage: BaggageClaim,
  mailbox: Mailbox,
  receipt: ReceiptText,
}

export function DashboardPage() {
  const [newOpen, setNewOpen] = useState(false)
  const { data: txData } = useQuery<any>(LIST_TRANSACTIONS)
  const { data: catData } = useQuery<any>(LIST_CATEGORIES)

  const transactions = txData?.listTransactions || []
  const categories = catData?.listCategories || []

  const totals = useMemo(() => {
    const now = new Date()
    const month = now.getMonth()
    const year = now.getFullYear()

    let totalBalance = 0
    let monthIncome = 0
    let monthExpense = 0

    transactions.forEach((t: any) => {
      const amt = Number(t.amount) || 0
      const isIncome = t.type === 'INCOME'
      totalBalance += isIncome ? amt : -amt

      const d = t.date ? new Date(t.date) : new Date(t.createdAt)
      if (d.getMonth() === month && d.getFullYear() === year) {
        if (isIncome) monthIncome += amt
        else monthExpense += amt
      }
    })

    return {
      totalBalance,
      monthIncome,
      monthExpense,
    }
  }, [transactions])

  const newestFive = useMemo(() => {
    return [...transactions]
      .sort((a: any, b: any) => {
        const da = a.date ? new Date(a.date).getTime() : new Date(a.createdAt).getTime()
        const db = b.date ? new Date(b.date).getTime() : new Date(b.createdAt).getTime()
        return db - da
      })
      .slice(0, 5)
  }, [transactions])

  // categories summary: count and total spent (expenses only)
  const categoriesSummary = useMemo(() => {
    const map: Record<string, { count: number; total: number; name?: string; color?: string }> = {}
    transactions.forEach((t: any) => {
      const catId = t.categoryId
      if (!map[catId]) map[catId] = { count: 0, total: 0, name: '', color: '' }
      map[catId].count += 1
      if (t.type !== 'INCOME') map[catId].total += Number(t.amount) || 0
    })

    categories.forEach((c: any) => {
      if (!map[c.id]) map[c.id] = { count: 0, total: 0, name: c.name, color: c.color }
      else { map[c.id].name = c.name; map[c.id].color = c.color }
    })

    return Object.keys(map).map((k) => ({ id: k, ...map[k] }))
  }, [transactions, categories])

  return (
    <Page>
      <div className="space-y-6">
        {/* Top summary cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="relative">
              <span className="absolute inset-y-0 left flex items-center text-purple-base">
                <Wallet className="w-5" />
              </span>
              <p className="pl-10 text-xs font-medium text-gray-500">SALDO TOTAL</p>
            </div>
            <p className="mt-3 text-3xl font-semibold text-gray-900">{formatCurrency(totals.totalBalance)}</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="relative">
              <span className="absolute inset-y-0 left flex items-center text-brand-base">
                <CircleArrowUp className="w-5" />
              </span>
              <p className="pl-10 text-xs font-medium text-gray-500">RECEITAS DO MÊS</p>
            </div>
            <p className="mt-3 text-3xl font-semibold text-gray-900">{formatCurrency(totals.monthIncome)}</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="relative">
              <span className="absolute inset-y-0 left flex items-center text-red-base">
                <CircleArrowDown className="w-5" />
              </span>
              <p className="pl-10 text-xs font-medium text-gray-500">DESPESAS DO MÊS</p>
            </div>
            <p className="mt-3 text-3xl font-semibold text-gray-900">{formatCurrency(totals.monthExpense)}</p>
          </div>
        </div>

        {/* Main content */}
        <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
          {/* Recent transactions */}
          <div className="rounded-xl border border-gray-200 bg-white p-0 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <h2 className="text-sm text-gray-500">Transações recentes</h2>
              <button className="text-xs font-medium text-brand-base hover:underline">
                <Link to="/transactions" className="inline-flex items-center justify-center gap-2">
                  Ver todas
                  <ChevronRight className="w-4 text-brand-base" />
                </Link>
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {newestFive.length === 0 ? (
                <div className="px-6 py-4 text-sm text-gray-500">Nenhuma transação registrada</div>
              ) : (
                newestFive.map((tx: any) => {
                  const cat = categories.find((c: any) => c.id === tx.categoryId)
                  const dateStr = new Date(tx.date || tx.createdAt).toLocaleDateString()
                  const isIncome = tx.type === 'INCOME'
                  const CategoryIcon = cat?.icon ? ICON_MAPPING[cat.icon] : null
                  const ArrowIcon = isIncome ? ArrowUpCircle : ArrowDownCircle
                  const amountSign = isIncome ? '+' : '-'

                  return (
                    <div key={tx.id} className="flex items-center justify-between px-6 py-3">

                      {/* LEFT SIDE */}
                      <div className="flex items-center gap-3 flex-1">
                        {CategoryIcon && (
                          <CategoryIcon className={`w-8 h-8 rounded-md p-2 ${cat?.color}`} />
                        )}

                        <div>
                          <div className="text-sm font-medium text-gray-800">
                            {tx.description || '—'}
                          </div>
                          <div className="text-xs text-gray-400">
                            {dateStr}
                          </div>
                        </div>
                      </div>

                      {/* MIDDLE */}
                      <div className="w-[180px] flex justify-center">
                        <span className={`rounded-full px-3 py-1 text-[11px] font-medium ${cat?.color || 'bg-gray-100 text-gray-700' }`}>
                          {cat?.name}
                        </span>
                      </div>

                      {/* RIGHT */}
                      <div className="w-[140px] flex items-center justify-end gap-1">
                        <span className="text-sm font-semibold">
                          {amountSign} {formatCurrency(tx.amount)}
                        </span>
                        <ArrowIcon className={`w-4 h-4 ${isIncome ? 'text-brand-base' : 'text-red-base'}`} />
                      </div>

                    </div>
                  )
                })
              )}
            </div>

            <div className="border-t border-gray-100 px-6 py-4">
              <Button variant="ghost" className="flex w-full items-center justify-center gap-2 text-xs text-brand-base" onClick={() => setNewOpen(true)}>
                <span className="text-base">+</span> Nova transação
              </Button>
            </div>
          </div>

          {/* Categories summary */}
          <div className="rounded-xl border border-gray-200 bg-white p-0 shadow-sm h-fit">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <h2 className="text-sm text-gray-500">
                CATEGORIAS
              </h2>
              <button className="text-xs font-medium text-brand-base hover:underline">
                <Link to="/categories" className="inline-flex items-center justify-center gap-2">
                  Gerenciar
                  <ChevronRight className="w-4 text-brand-base" />
                </Link>
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {categoriesSummary.length === 0 ? (
                <div className="px-4 py-4 text-sm text-gray-500">Nenhuma categoria</div>
              ) : (
                categoriesSummary.sort((a, b) => b.total - a.total).map((cat) => (
                  <div key={cat.id} className="flex items-center justify-between px-6 py-3">
                    <div className="flex items-center gap-3">
                      <span className={`rounded-full px-3 py-1 text-[11px] font-medium ${cat.color || 'bg-gray-100 text-gray-700'}`}>{cat.name || 'Sem nome'}</span>
                      <span className="text-[11px] text-gray-400">{cat.count} itens</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-800">{formatCurrency(cat.total)}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <NewTransactionDialog open={newOpen} onOpenChange={setNewOpen} />
    </Page>
  )
}
