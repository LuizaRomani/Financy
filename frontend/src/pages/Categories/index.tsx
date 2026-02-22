import { Page } from "../../components/Page"
import { Button } from "../../components/ui/button"
import { SquarePen, Trash } from "lucide-react"
import { useState } from "react"
import { useQuery } from "@apollo/client/react"
import { LIST_CATEGORIES } from "../../lib/graphql/queries/Categories"
import { NewCategoryDialog } from "./components/NewCategoryDialog"
import { EditCategoryDialog } from "./components/EditCategoryDialog"
import { DeleteCategoryDialog } from "./components/DeleteCategoryDialog"

import {
  BriefcaseBusiness,
  CarFront,
  HeartPulse,
  PiggyBank,
  ShoppingCart,
  Ticket,
  Archive,
  Utensils,
  PawPrint,
  House,
  Gift,
  Dumbbell,
  BookOpen,
  BaggageClaim,
  Mailbox,
  ReceiptText
} from "lucide-react"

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

const COLORS = [
  "bg-emerald-50 text-emerald-600",
  "bg-blue-50 text-blue-600",
  "bg-purple-50 text-purple-600",
  "bg-pink-50 text-pink-600",
  "bg-red-50 text-red-500",
  "bg-orange-50 text-orange-600",
  "bg-yellow-50 text-yellow-600",
]

export function CategoriesPage() {
  // Removed static mock data — categories will be fetched from GraphQL
  const summaryCards = [
    { label: "TOTAL DE CATEGORIAS", value: "0", icon: "" },
    { label: "TOTAL DE TRANSAÇÕES", value: "0", icon: "" },
    { label: "CATEGORIA MAIS UTILIZADA", value: "-", icon: "", highlight: false },
  ]

  const categories: any[] = []

  const [openNew, setOpenNew] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null)

  const { data, loading, refetch } = useQuery<{ listCategories: any[] }>(
    LIST_CATEGORIES
  )

  const cats = data?.listCategories ?? []

  const handleEdit = (cat: any) => {
    setSelectedCategory(cat)
    setOpenEdit(true)
  }

  const handleDelete = (cat: any) => {
    setSelectedCategory(cat)
    setOpenDelete(true)
  }

  return (
    <Page>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Categorias</h1>
          <p className="text-sm text-gray-500">Organize suas transações por categorias</p>
        </div>
        <Button onClick={() => setOpenNew(true)} className="bg-brand-base hover:bg-brand-dark text-white rounded-lg px-4">
          + Nova categoria
        </Button>
      </div>

      {/* Summary cards */}
      <div className="mb-8 grid gap-4 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className={`flex items-center justify-between rounded-xl border border-gray-200 bg-white px-6 py-5 shadow-sm ${card.highlight ? "bg-emerald-50/60 border-emerald-100" : ""}`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 text-lg">{card.icon}</div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{card.label}</p>
                <p className="text-xl font-semibold text-gray-900">{card.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {loading && <div>Carregando...</div>}
        {!loading && cats.map((cat) => {
          const IconComponent = ICON_MAPPING[cat.icon] || Utensils
          const categoryColor = cat.color || "bg-emerald-50 text-emerald-600"
          return (
            <div key={cat.id} className="flex h-full flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <h2 className="text-sm font-semibold text-gray-900">{cat.name}</h2>
                  <p className="text-xs text-gray-500">{cat.description}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <button onClick={() => handleDelete(cat)} className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50"><Trash className="h-4 w-4 text-red-base"/></button>
                  <button onClick={() => handleEdit(cat)} className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50"><SquarePen className="h-4 w-4"/></button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-[11px] font-medium flex items-center gap-2 ${categoryColor}`}>
                  <IconComponent className="h-3 w-3" />
                  {cat.name}
                </span>
                <span className="text-[11px] text-gray-400">{new Date(cat.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          )
        })}
      </div>

      <NewCategoryDialog open={openNew} onOpenChange={setOpenNew} onCreated={() => refetch()} />
      <EditCategoryDialog open={openEdit} onOpenChange={setOpenEdit} category={selectedCategory} onUpdated={() => refetch()} />
      <DeleteCategoryDialog open={openDelete} onOpenChange={setOpenDelete} category={selectedCategory} onDeleted={() => refetch()} />
    </Page>
  )
}

