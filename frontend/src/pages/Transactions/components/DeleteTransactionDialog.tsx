import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog"
import { Button } from "../../../components/ui/button"
import { useMutation } from "@apollo/client/react"
import { DELETE_TRANSACTION } from "../../../lib/graphql/mutations/Transactions"
import { LIST_TRANSACTIONS } from "../../../lib/graphql/queries/Transactions"
import { formatCurrency } from "../../../lib/utils"

interface DeleteTransactionProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  transaction: any | null
  onDeleted?: () => void
}

export function DeleteTransactionDialog({ open, onOpenChange, transaction, onDeleted }: DeleteTransactionProps) {
  const [loading, setLoading] = useState(false)

  const [deleteTransaction] = useMutation(DELETE_TRANSACTION, {
    refetchQueries: [LIST_TRANSACTIONS],
    awaitRefetchQueries: true,
    onCompleted: () => {
      setLoading(false)
      onOpenChange(false)
      onDeleted?.()
    },
  })

  const handleDelete = async () => {
    if (!transaction) return
    setLoading(true)
    await deleteTransaction({ variables: { id: transaction.id } })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader className="text-sm text-gray-500">
          <DialogTitle className="text-gray-800">Excluir transação</DialogTitle>
          Tem certeza que deseja excluir esta transação?
        </DialogHeader>

        <div className="mt-4">
          <p className="text-sm text-gray-700">{transaction?.description}</p>
          <p className="text-xs text-gray-400 mt-2">Valor: {formatCurrency(transaction?.amount)}</p>
        </div>

        <DialogFooter>
          <div className="flex gap-2 w-full">
            <Button variant="ghost" className="flex-1" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button className="flex-1 bg-red-600 text-white" onClick={handleDelete} disabled={loading}>
              Excluir
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
