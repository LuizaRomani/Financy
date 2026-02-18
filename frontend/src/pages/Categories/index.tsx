import { Page } from "../../components/Page"
import { Button } from "../../components/ui/button"
import { SquarePen, Trash } from "lucide-react"

export function CategoriesPage() {
  const summaryCards = [
    {
      label: "TOTAL DE CATEGORIAS",
      value: "8",
      icon: "🏷️",
    },
    {
      label: "TOTAL DE TRANSAÇÕES",
      value: "27",
      icon: "↕️",
    },
    {
      label: "CATEGORIA MAIS UTILIZADA",
      value: "Alimentação",
      icon: "🍽️",
      highlight: true,
    },
  ]

  const categories = [
    {
      name: "Alimentação",
      description: "Restaurantes, delivery e refeições",
      chip: "Alimentação",
      chipColor: "bg-blue-50 text-blue-600",
      items: "12 itens",
    },
    {
      name: "Entretenimento",
      description: "Cinema, jogos e lazer",
      chip: "Entretenimento",
      chipColor: "bg-pink-50 text-pink-600",
      items: "2 itens",
    },
    {
      name: "Investimento",
      description: "Aplicações e retornos financeiros",
      chip: "Investimento",
      chipColor: "bg-green-50 text-green-600",
      items: "1 item",
    },
    {
      name: "Mercado",
      description: "Compras de supermercado e mantimentos",
      chip: "Mercado",
      chipColor: "bg-orange-50 text-orange-600",
      items: "3 itens",
    },
    {
      name: "Salário",
      description: "Renda mensal e bonificações",
      chip: "Salário",
      chipColor: "bg-emerald-50 text-emerald-600",
      items: "3 itens",
    },
    {
      name: "Saúde",
      description: "Medicamentos, consultas e exames",
      chip: "Saúde",
      chipColor: "bg-red-50 text-red-500",
      items: "0 itens",
    },
    {
      name: "Transporte",
      description: "Gasolina, transporte público e viagens",
      chip: "Transporte",
      chipColor: "bg-purple-50 text-purple-600",
      items: "8 itens",
    },
    {
      name: "Utilidades",
      description: "Energia, água, internet e telefone",
      chip: "Utilidades",
      chipColor: "bg-yellow-50 text-yellow-600",
      items: "7 itens",
    },
  ]

  return (
    <Page>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Categorias</h1>
          <p className="text-sm text-gray-500">
            Organize suas transações por categorias
          </p>
        </div>
        <Button className="bg-brand-base hover:bg-brand-dark text-white rounded-lg px-4">
          + Nova categoria
        </Button>
      </div>

      {/* Summary cards */}
      <div className="mb-8 grid gap-4 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className={`flex items-center justify-between rounded-xl border border-gray-200 bg-white px-6 py-5 shadow-sm ${card.highlight ? "bg-emerald-50/60 border-emerald-100" : ""
              }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 text-lg">
                {card.icon}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  {card.label}
                </p>
                <p className="text-xl font-semibold text-gray-900">
                  {card.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="flex h-full flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div className="mb-4 flex items-start justify-between gap-2">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-gray-900">
                  {cat.name}
                </h2>
                <p className="text-xs text-gray-500">{cat.description}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <button className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50">
                  <Trash className="h-4 w-4 text-red-base"/>
                </button>
                <button className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50">
                <SquarePen className="h-4 w-4"/>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${cat.chipColor}`}
              >
                {cat.chip}
              </span>
              <span className="text-[11px] text-gray-400">{cat.items}</span>
            </div>
          </div>
        ))}
      </div>
    </Page>
  )
}

