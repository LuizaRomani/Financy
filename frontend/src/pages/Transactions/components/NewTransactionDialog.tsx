import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../../../components/ui/dialog"
import { Input } from "../../../components/ui/input"
import { Label } from "../../../components/ui/label"
import { Button } from "../../../components/ui/button"
import { useMutation, useQuery } from "@apollo/client/react"
import { CREATE_TRANSACTION } from "../../../lib/graphql/mutations/Transactions"
import { LIST_TRANSACTIONS } from "../../../lib/graphql/queries/Transactions"
import { LIST_CATEGORIES } from "../../../lib/graphql/queries/Categories"
import { formatCurrency, parseCurrencyPtBr } from "../../../lib/utils"
import { ArrowDownCircle, ArrowUpCircle } from "lucide-react"
import { useEffect } from "react"

interface NewTransactionProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onCreated?: () => void
}

export function NewTransactionDialog({ open, onOpenChange, onCreated }: NewTransactionProps) {
    const [description, setDescription] = useState("")
    const [amount, setAmount] = useState(0)
    const [amountInput, setAmountInput] = useState("R$ 0,00")
    const [type, setType] = useState<"INCOME" | "EXPENSE">("EXPENSE")
    const [categoryId, setCategoryId] = useState<string>("")
    const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10))

    useEffect(() => {
        if (open) setAmountInput(formatCurrency(amount))
    }, [open])

    const { data: categoriesData } = useQuery<any>(LIST_CATEGORIES)
    const categories = categoriesData?.listCategories || []

    const [createTransaction, { loading }] = useMutation(CREATE_TRANSACTION, {
        refetchQueries: [LIST_TRANSACTIONS],
        awaitRefetchQueries: true,
        onCompleted: () => {
            setDescription("")
            setAmount(0)
            setAmountInput("R$ 0,00")
            setType("EXPENSE")
            setCategoryId("")
            setDate(new Date().toISOString().slice(0, 10))
            onOpenChange(false)
            onCreated?.()
        },
    })

    const handleSubmit = async () => {
        if (!amount || !categoryId) return
        await createTransaction({
            variables: {
                data: {
                    amount: Number(amount),
                    type,
                    description: description.trim() || null,
                    date: date ? new Date(date).toISOString() : null,
                    categoryId,
                },
            },
        })
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader className="text-sm text-gray-500">
                    <DialogTitle className="text-gray-800">Nova transação</DialogTitle>
                    Registre sua despesa ou receita
                </DialogHeader>

                <div className="space-y-4">
                    <div>
                        <div className="mt-2 flex gap-2">
                            <button
                                type="button"
                                onClick={() => setType("EXPENSE")}
                                className={`flex-1 h-10 rounded-md border flex items-center justify-center gap-2 transition
        ${type === "EXPENSE"
                                        ? "border-red-base"
                                        : "border-gray-200 bg-white hover:bg-gray-50"
                                    }`}
                            >
                                <ArrowDownCircle className="w-4 h-4 text-red-base" />
                                <span>Despesa</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setType("INCOME")}
                                className={`flex-1 h-10 rounded-md border flex items-center justify-center gap-2 transition
        ${type === "INCOME"
                                        ? "border-brand-base"
                                        : "border-gray-200 bg-white hover:bg-gray-50"
                                    }`}
                            >
                                <ArrowUpCircle className="w-4 h-4 text-brand-base" />
                                <span>Receita</span>
                            </button>
                        </div>
                    </div>

                    <div>
                        <Label>Descrição</Label>
                        <Input className="placeholder:text-gray-400" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ex. Almoço no restaurante" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <Label>Data</Label>
                            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>

                        <div>
                            <Label>Valor</Label>
                            <Input
                                type="text"
                                inputMode="decimal"
                                placeholder="R$ 0,00"
                                value={amountInput}
                                onChange={(e) => {
                                    const raw = e.target.value
                                    setAmountInput(raw)
                                    setAmount(parseCurrencyPtBr(raw))
                                }}
                                onBlur={() => setAmountInput(formatCurrency(amount))}
                            />
                        </div>
                    </div>
                    <div>
                        <Label>Categoria</Label>
                        <select className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                            <option value="">Selecione</option>
                            {categories.map((c: any) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <DialogFooter>
                    <Button className="w-full bg-brand-base hover:bg-brand-dark text-primary-foreground font-semibold rounded-lg py-2" onClick={handleSubmit} disabled={loading}>
                        Salvar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
