import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRelativeDate(date: Date | string): string {
  const now = new Date()
  const past = new Date(date)
  const diffInMs = now.getTime() - past.getTime()
  const diffInSeconds = Math.floor(diffInMs / 1000)
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)

  if (diffInSeconds < 60) {
    return "Agora"
  }

  if (diffInMinutes < 60) {
    return `Há ${diffInMinutes} ${diffInMinutes === 1 ? "minuto" : "minutos"}`
  }

  if (diffInHours < 24) {
    return `Há ${diffInHours} ${diffInHours === 1 ? "hora" : "horas"}`
  }

  if (diffInDays === 1) {
    return "Ontem"
  }

  return `Há ${diffInDays} ${diffInDays === 1 ? "dia" : "dias"}`
}

/**
 * Formats a number as Brazilian Real currency (R$ 0,00)
 * @param value - The numeric value to format
 * @returns Formatted string in format "R$ 0,00"
 */
export function formatCurrency(value: number | string | null | undefined): string {
  const numValue = Number(value) || 0
  return numValue.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/**
 * Parses a pt-BR currency string (e.g. "R$ 1.234,56" or "1234,56") to number.
 * @param value - String in reais format (comma as decimal, optional dots as thousands)
 * @returns Parsed number or 0
 */
export function parseCurrencyPtBr(value: string | null | undefined): number {
  if (value == null || typeof value !== 'string') return 0
  const s = value.replace(/\s/g, '').replace(/R\$/gi, '').trim()
  if (!s) return 0
  // pt-BR: 1.234,56 -> remove dots, replace comma with dot
  const noThousands = s.replace(/\./g, '')
  const withDotDecimal = noThousands.replace(',', '.')
  const num = parseFloat(withDotDecimal)
  return Number.isFinite(num) ? num : 0
}
