"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return <span className="theme-toggle" aria-hidden="true" />

  const isDark = resolvedTheme === "dark"
  const Icon = isDark ? Sun : Moon

  return (
    <button
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  )
}
