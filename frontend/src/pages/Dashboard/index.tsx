import { Page } from "../../components/Page"
import { Button } from "../../components/ui/button"
import { Link } from "react-router-dom"
import { Wallet, CircleArrowUp, CircleArrowDown, ChevronRight } from "lucide-react"

export function IdeasPage() {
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
            <p className="mt-3 text-3xl font-semibold text-gray-900">
              R$ 12.847,32
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="relative">
              <span className="absolute inset-y-0 left flex items-center text-brand-base">
                <CircleArrowUp className="w-5" />
              </span>
              <p className="pl-10 text-xs font-medium text-gray-500">RECEITAS DO MÊS</p>
            </div>
            <p className="mt-3 text-3xl font-semibold text-gray-900">
              R$ 4.250,00
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="relative">
              <span className="absolute inset-y-0 left flex items-center text-red-base">
                <CircleArrowDown className="w-5" />
              </span>
              <p className="pl-10 text-xs font-medium text-gray-500">DESPESAS DO MÊS</p>
            </div>
            <p className="mt-3 text-3xl font-semibold text-gray-900">
              R$ 2.180,45
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
          {/* Recent transactions */}
          <div className="rounded-xl border border-gray-200 bg-white p-0 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <h2 className="text-sm text-gray-500">
                TRANSAÇÕES RECENTES
              </h2>

              <button className="text-xs font-medium text-brand-base hover:underline">
                <Link to="/transactions" className="inline-flex items-center justify-center gap-2">
                  Ver todas
                  <ChevronRight className="w-4 text-brand-base" />
                </Link>
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {[
                {
                  title: "Pagamento de Salário",
                  date: "01/12/25",
                  tag: "Receita",
                  tagColor: "bg-emerald-50 text-emerald-600",
                  amount: "+ R$ 4.250,00",
                  amountColor: "text-emerald-600",
                },
                {
                  title: "Jantar no Restaurante",
                  date: "30/11/25",
                  tag: "Alimentação",
                  tagColor: "bg-blue-50 text-blue-600",
                  amount: "- R$ 89,50",
                  amountColor: "text-red-500",
                },
                {
                  title: "Posto de Gasolina",
                  date: "29/11/25",
                  tag: "Transporte",
                  tagColor: "bg-purple-50 text-purple-600",
                  amount: "- R$ 100,00",
                  amountColor: "text-red-500",
                },
                {
                  title: "Compras no Mercado",
                  date: "28/11/25",
                  tag: "Mercado",
                  tagColor: "bg-orange-50 text-orange-600",
                  amount: "- R$ 156,80",
                  amountColor: "text-red-500",
                },
                {
                  title: "Retorno de Investimento",
                  date: "26/11/25",
                  tag: "Investimento",
                  tagColor: "bg-green-50 text-green-600",
                  amount: "+ R$ 340,25",
                  amountColor: "text-emerald-600",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-800">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-gray-400">{item.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-medium ${item.tagColor}`}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={`text-sm font-semibold ${item.amountColor}`}
                    >
                      {item.amount}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 px-6 py-4">
              <Button
                variant="ghost"
                className="flex w-full items-center justify-center gap-2 text-xs text-brand-base"
              >
                <span className="text-base">+</span>
                Nova transação
              </Button>
            </div>
          </div>

          {/* Categories summary */}
          <div className="rounded-xl border border-gray-200 bg-white p-0 shadow-sm">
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
              {[
                {
                  name: "Alimentação",
                  color: "bg-blue-50 text-blue-600",
                  items: "12 itens",
                  total: "R$ 542,30",
                },
                {
                  name: "Transporte",
                  color: "bg-purple-50 text-purple-600",
                  items: "8 itens",
                  total: "R$ 385,50",
                },
                {
                  name: "Mercado",
                  color: "bg-orange-50 text-orange-600",
                  items: "3 itens",
                  total: "R$ 298,75",
                },
                {
                  name: "Entretenimento",
                  color: "bg-pink-50 text-pink-600",
                  items: "4 itens",
                  total: "R$ 186,20",
                },
                {
                  name: "Utilidades",
                  color: "bg-yellow-50 text-yellow-600",
                  items: "7 itens",
                  total: "R$ 245,80",
                },
              ].map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-center justify-between px-6 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-medium ${cat.color}`}
                    >
                      {cat.name}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      {cat.items}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {cat.total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Page>
  )
}
