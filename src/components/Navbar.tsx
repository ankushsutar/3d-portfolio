"use client"
import { useUI } from "@/store/useUI"

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
]

export default function Navbar() {
  const { theme, setTheme } = useUI()
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 backdrop-blur-xl bg-white/10 border border-white/10 rounded-full px-4 py-2 shadow-glass">
      <ul className="flex items-center gap-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <a className="px-3 py-1 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30" href={l.href}>
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="ml-2 px-3 py-1 rounded-full bg-[var(--bg-soft)] border border-white/10 hover:bg-white/10"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </li>
      </ul>
    </nav>
  )
}
