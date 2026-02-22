import { useMutation } from "@apollo/client/react"
import { Button } from "../../../components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../../../components/ui/dialog"
import { DELETE_CATEGORY } from "../../../lib/graphql/mutations/Categories"
import { LIST_CATEGORIES } from "../../../lib/graphql/queries/Categories"

interface DeleteCategoryProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    category: any | null
    onDeleted?: () => void
}

export function DeleteCategoryDialog({
    open,
    onOpenChange,
    category,
    onDeleted,
}: DeleteCategoryProps) {
    const [deleteCategory, { loading }] = useMutation(DELETE_CATEGORY, {
        refetchQueries: [LIST_CATEGORIES],
        awaitRefetchQueries: true,
        onCompleted: () => {
            onOpenChange(false)
            onDeleted?.()
        },
    })

    const handleDelete = async () => {
        if (!category) return
        await deleteCategory({
            variables: {
                id: category.id,
            },
        })
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-sm">
                <DialogHeader>
                    <DialogTitle>Remover categoria</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">
                    Tem certeza que deseja remover{" "}
                    <span className="font-bold">{category?.name}</span>? Essa ação não
                    poderá ser desfeita.
                </p>
                <DialogFooter>
                    <Button
                        className="w-full bg-red-base hover:bg-red-dark text-primary-foreground font-semibold rounded-lg py-2"
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={loading}
                    >
                        Remover
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
