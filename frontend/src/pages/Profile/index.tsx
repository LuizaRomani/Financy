import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/stores/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Mail, User, LogOut } from "lucide-react"
import { toast } from "sonner"
import { useMutation } from "@apollo/client/react"
import { UPDATE_USER } from "@/lib/graphql/mutations/Members"

export function ProfilePage() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const [name, setName] = useState(user?.name ?? "")

  const email = user?.email ?? ""

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault()
    if (!user) return toast.error('Usuário não autenticado')

    updateUser({ variables: { id: user.id, data: { name: name.trim() } } }).catch((err) => {
      console.error(err)
      toast.error('Erro ao salvar alterações')
    })
  }

  const [updateUser] = useMutation(UPDATE_USER, {
    onCompleted: (res: any) => {
      const updated = res.updateUser
      // update auth store
      useAuthStore.setState({ user: { ...useAuthStore.getState().user, name: updated.name, updatedAt: updated.updatedAt } })
      toast.success('Alterações salvas com sucesso!')
    },
  })

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const getInitials = (fullName?: string | null) => {
    if (!fullName) return ""
    const parts = fullName.trim().split(/\s+/)
    const first = parts[0]?.charAt(0)
    const second = parts[1]?.charAt(0)
    return (first + (second || "")).toUpperCase()
  }

  return (
    <div className="flex min-h-[calc(100vh-6rem)] items-center justify-center">
      <div className="w-full max-w-[448px] rounded-2xl border border-gray-200 bg-white p-10 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-gray-300 text-2xl font-semibold text-gray-800">
              {getInitials(user?.name)}
            </AvatarFallback>
          </Avatar>
          <h1 className="mt-4 text-lg font-semibold text-gray-900">
            {user?.name || "Conta"}
          </h1>
          <p className="text-sm text-gray-500">{email || "email@exemplo.com"}</p>
        </div>

        <div className="my-6 h-px w-full bg-gray-100" />

        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-xs text-gray-700">
              Nome completo
            </Label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                <User className="h-4 w-4" />
              </span>
              <Input
                id="fullName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10 text-sm"
                placeholder="Seu nome completo"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs text-gray-700">
              E-mail
            </Label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Mail className="h-4 w-4" />
              </span>
              <Input
                id="email"
                type="email"
                value={email}
                disabled
                className="pl-10 text-sm bg-gray-50"
              />
            </div>
            <p className="text-[11px] text-gray-400">
              O e-mail não pode ser alterado
            </p>
          </div>

          <Button
            type="submit"
            className="mt-2 w-full rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
          >
            Salvar alterações
          </Button>
        </form>

        <Button
          variant="outline"
          className="mt-4 w-full border-gray-300 hover:bg-gray-200 hover:text-gray-700"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 text-red-600" />
          Sair da conta
        </Button>
      </div>
    </div>
  )
}

