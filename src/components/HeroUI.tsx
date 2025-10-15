"use client"
import { useUI } from "@/store/useUI"
import { usePortfolio } from "@/store/usePortfolio"

export default function HeroUI() {
  const { setPanelOpen } = useUI()
  const { active } = usePortfolio()
  return (
    <div className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-[0_10px_40px_rgba(255,31,139,0.45)]">Modern 3D Portfolio</h1>
      <p className="mt-3 max-w-xl text-[color:var(--fg-muted)]">Interactive sphere navigation, immersive 3D, and refined UI.</p>
      <div className="pointer-events-auto mt-6 flex gap-3">
        <a href="#projects" className="px-5 py-2 rounded-full bg-[var(--accent)] hover:bg-[#e0127e] transition">View Projects</a>
        <button onClick={() => setPanelOpen(true)} className="px-5 py-2 rounded-full bg-[var(--bg-soft)] border border-white/10 hover:bg-white/10 transition">{active ? "Open Details" : "Open Panel"}</button>
      </div>
    </div>
  )
}
