import { Link, useLocation, useNavigate } from "react-router-dom"
import { useAuthStore } from "../stores/auth"
import logo from "@/assets/logo.svg"
import { Button } from "./ui/button"
import { LogOut } from "lucide-react"
import { Avatar, AvatarFallback } from "./ui/avatar"

export function Header() {
  const { user, logout, isAuthenticated } = useAuthStore()
  const location = useLocation()
  const navigate = useNavigate()

  const getInitials = (name?: string | null) => {
    if (!name) return ""
    const parts = name.trim().split(/\s+/)
    const first = parts[0]?.charAt(0)
    const second = parts[1]?.charAt(0)
    return (first + (second || "")).toUpperCase()
  }

  const navItems = [
    { label: "Dashboard", path: "/" },
    { label: "Transações", path: "/transactions" },
    { label: "Categorias", path: "/categories" },
  ]

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <header className="w-full bg-white shadow-sm">
      {isAuthenticated && (
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
          {/* Logo on the left */}
          <div className="flex min-w-[180px] items-center">
            <img src={logo} alt="Financy" className="h-8 w-auto" />
          </div>

          {/* Center navigation */}
          <nav className="flex items-center justify-center gap-10 text-sm font-medium text-gray-500">
            {navItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.path)

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative transition-colors ${
                    isActive ? "text-primary" : "hover:text-gray-700"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Profile on the right */}
          <div className="flex min-w-[200px] items-center justify-end gap-4">
            <button
              type="button"
              className="flex items-center gap-3 rounded-2xl px-3 py-1 text-left "
              onClick={() => navigate("/profile")}
            >
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-gray-300 text-lg font-semibold text-gray-800">
                  {getInitials(user?.name)}
                </AvatarFallback>
              </Avatar>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
