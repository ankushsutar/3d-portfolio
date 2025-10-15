"use client"
import { useEffect, useState } from "react"
import { useUI } from "@/store/useUI"
import clsx from "clsx"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useUI()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    if (theme === "light") root.classList.add("light")
    else root.classList.remove("light")
    localStorage.setItem("theme", theme)
  }, [theme, mounted])

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as "dark" | "light" | null)
    if (saved) setTheme(saved)
  }, [setTheme])

  return <div className={clsx("min-h-screen bg-[var(--bg)] text-[var(--fg)]")}>{children}</div>
}
