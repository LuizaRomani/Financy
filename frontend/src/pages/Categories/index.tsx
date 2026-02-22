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
  ReceiptText,
  Tag,
  ArrowDownUp,
} from "lucide-react"
import { LIST_TRANSACTIONS } from "@/lib/graphql/queries/Transactions"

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

export function CategoriesPage() {
  const { data: txData } = useQuery<{ listTransactions: any[] }>(LIST_TRANSACTIONS)

  // categories and transactions summary (computed after queries)
  const totalTransactions = (txData?.listTransactions ?? []).length

  const { data, loading, refetch } = useQuery<{ listCategories: any[] }>(
    LIST_CATEGORIES
  )

  const cats = data?.listCategories ?? []

  const totalCategories = cats.length

  // helper to normalize category id values to string
  const getCatId = (c: any) => {
    if (!c && c !== 0) return ""
    if (typeof c === "string") return c
    if (typeof c === "number") return String(c)
    return c?.id ?? c?._id ?? ""
  }

  // build a simple map of categoryId -> count of transactions
  const categoryCounts: Record<string, number> = {}
  txData?.listTransactions?.forEach((t: any) => {
    const rawCatId = t.categoryId ?? t.category
    const id = getCatId(rawCatId)
    if (!id) return
    categoryCounts[String(id)] = (categoryCounts[String(id)] || 0) + 1
  })

  let mostUsedCategory: any = null
  if (Object.keys(categoryCounts).length > 0) {
    const bestId = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0][0]
    const bestCat = cats.find((c: any) => getCatId(c) === bestId)
    const bestName = bestCat?.name || bestId
    mostUsedCategory = {
      id: bestId,
      name: bestName,
      count: categoryCounts[bestId],
      icon: bestCat?.icon,
      color: bestCat?.color,
    }
  }

  const summaryCards = [
    { label: "TOTAL DE CATEGORIAS", value: String(totalCategories), icon: Tag},
    { label: "TOTAL DE TRANSAÇÕES", value: String(totalTransactions), icon: ArrowDownUp},
    { label: "CATEGORIA MAIS UTILIZADA", value: mostUsedCategory, icon: '' },
  ]

  const [openNew, setOpenNew] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null)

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
        {summaryCards.map((card) => {
          const isMost = card.label === "CATEGORIA MAIS UTILIZADA" && card.value && typeof card.value === "object"
          const IconComp: any = isMost ? (ICON_MAPPING[card.value.icon] || Tag) : card.icon
          const iconColor = isMost
            ? (card.value.color || "")
            : card.label === "TOTAL DE TRANSAÇÕES"
              ? "purple-base"
              : ""
          const title = isMost ? `${card.value.name}` : card.value
          return (
            <div
              key={card.label}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-6 py-5 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg text-lg">
                  <IconComp
                    className={
                      card.label === "TOTAL DE TRANSAÇÕES"
                        ? "h-6 w-6 text-purple-base"
                        : iconColor
                          ? `h-6 w-6 text-${iconColor}`
                          : "h-6 w-6"
                    }
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-semibold text-gray-900">{title ?? "-"}</p>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{card.label}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Categories grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {loading && <div>Carregando...</div>}
        {!loading && cats.map((cat) => {
          const IconComponent = ICON_MAPPING[cat.icon] || Utensils
          const categoryColor = cat.color || "bg-emerald-50 text-emerald-600"
          const catId = getCatId(cat)
          return (
            <div key={cat.id} className="flex h-full flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 py-6 shadow-sm">

              {/* TOP */}
              <div className="flex items-start justify-between">
                <IconComponent
                  className={`h-10 w-10 rounded-md py-3 ${categoryColor}`}
                />

                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <button
                    onClick={() => handleDelete(cat)}
                    className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50"
                  >
                    <Trash className="h-4 w-4 text-red-base" />
                  </button>
                  <button
                    onClick={() => handleEdit(cat)}
                    className="rounded border border-gray-200 px-2 py-1 hover:bg-gray-50"
                  >
                    <SquarePen className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* MIDDLE */}
              <div className="mt-4 space-y-1">
                <h2 className="text-md font-semibold text-gray-900">
                  {cat.name}
                </h2>
                <p className="text-sm text-gray-500">
                  {cat.description}
                </p>
              </div>

              {/* BOTTOM */}
              <div className="mt-4 flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-[11px] font-medium ${categoryColor}`}>
                  {cat.name}
                </span>
                <span className="text-[11px] text-gray-400">
                  {categoryCounts[catId] ?? 0} itens
                </span>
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

