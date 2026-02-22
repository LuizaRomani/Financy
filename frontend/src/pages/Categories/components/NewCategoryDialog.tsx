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
import { useMutation } from "@apollo/client/react"
import { CREATE_CATEGORY } from "../../../lib/graphql/mutations/Categories"
import { LIST_CATEGORIES } from "../../../lib/graphql/queries/Categories"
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

interface NewCategoryProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onCreated?: () => void
}

const ICON_LIST = [
    { id: "briefcase", Icon: BriefcaseBusiness, label: "Trabalho" },
    { id: "car", Icon: CarFront, label: "Carro" },
    { id: "heart", Icon: HeartPulse, label: "Saúde" },
    { id: "piggy", Icon: PiggyBank, label: "Dinheiro" },
    { id: "shopping", Icon: ShoppingCart, label: "Compras" },
    { id: "ticket", Icon: Ticket, label: "Entretenimento" },
    { id: "archive", Icon: Archive, label: "Ideias" },
    { id: "utensils", Icon: Utensils, label: "Restaurante" },
    { id: "paw", Icon: PawPrint, label: "Animais" },
    { id: "house", Icon: House, label: "Casa" },
    { id: "gift", Icon: Gift, label: "Presentes" },
    { id: "dumbbell", Icon: Dumbbell, label: "Academia" },
    { id: "book", Icon: BookOpen, label: "Livros" },
    { id: "baggage", Icon: BaggageClaim, label: "Viagem" },
    { id: "mailbox", Icon: Mailbox, label: "Recebidos" },
    { id: "receipt", Icon: ReceiptText, label: "Gastos" },
]

const COLORS = [
    { id: "emerald", label: "bg-green-light text-green-dark", bg: "bg-brand-base" },
    { id: "blue", label: "bg-blue-light text-blue-dark", bg: "bg-blue-base" },
    { id: "purple", label: "bg-purple-light text-purple-dark", bg: "bg-purple-base" },
    { id: "pink", label: "bg-pink-light text-pink-dark", bg: "bg-pink-base" },
    { id: "red", label: "bg-red-light text-red-dark", bg: "bg-red-base" },
    { id: "orange", label: "bg-orange-light text-orange-dark", bg: "bg-orange-base" },
    { id: "yellow", label: "bg-yellow-light text-yellow-dark", bg: "bg-yellow-base" },
]

export function NewCategoryDialog({ open, onOpenChange, onCreated }: NewCategoryProps) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [selectedIconId, setSelectedIconId] = useState(ICON_LIST[0].id)
    const [selectedColor, setSelectedColor] = useState(COLORS[0].label)

    const [createCategory, { loading }] = useMutation(CREATE_CATEGORY, {
        refetchQueries: [LIST_CATEGORIES],
        awaitRefetchQueries: true,
        onCompleted: () => {
            setName("")
            setDescription("")
            setSelectedIconId(ICON_LIST[0].id)
            setSelectedColor(COLORS[0].label)
            onOpenChange(false)
            onCreated?.()
        },
    })

    const handleSubmit = async () => {
        if (!name.trim()) return
        await createCategory({
            variables: {
                data: {
                    name: name.trim(),
                    description: description.trim() || null,
                    icon: selectedIconId,
                    color: selectedColor,
                },
            },
        })
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader className="text-sm text-gray-500">
                    <DialogTitle className="text-gray-800">Nova categoria</DialogTitle>
                    Organize suas transações com categorias
                </DialogHeader>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="cat-name">Título</Label>
                        <Input
                            id="cat-name"
                            placeholder="Ex. Alimentação"
                            className="placeholder:text-gray-400"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="cat-desc">Descrição</Label>
                        <Input
                            id="cat-desc"
                            placeholder="Descrição da categoria"
                            className="placeholder:text-gray-400"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <p className="text-xs text-gray-400">Opcional</p>
                    </div>

                    <div>
                        <Label>Ícone</Label>
                        <div className="mt-2 grid grid-cols-8 gap-2">
                            {ICON_LIST.map(({ id, Icon }) => (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => setSelectedIconId(id)}
                                    className={`h-10 w-10 rounded-md border flex items-center justify-center transition ${selectedIconId === id
                                        ? "border-emerald-600 bg-emerald-50"
                                        : "border-gray-200 bg-white hover:bg-gray-50"
                                        }`}
                                >
                                    <Icon className="h-5 w-5 text-gray-500" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <Label>Cor</Label>
                        <div className="mt-2 flex gap-2">
                            {COLORS.map((color) => (
                                <button
                                    key={color.id}
                                    type="button"
                                    onClick={() => setSelectedColor(color.label)}
                                    className={`${color.bg} h-7 w-full rounded-md border-4 border-white ring-1 ${selectedColor === color.label ? 'ring-emerald-600' : 'ring-gray-300'} `}
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button className="w-full bg-brand-base hover:bg-brand-dark text-primary-foreground font-semibold rounded-lg py-2"
                        onClick={handleSubmit} disabled={loading}>
                        Salvar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
