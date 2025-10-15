"use client"
import { AnimatePresence, motion } from "framer-motion"
import { usePortfolio } from "@/store/usePortfolio"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"
import { useUI } from "@/store/useUI"

export default function ProjectPanel() {
  const { active, setActive } = usePortfolio()
  const { panelOpen, setPanelOpen } = useUI()

  const code = `// Example component snippet
export function FancyButton() {
  return <button className="px-4 py-2 rounded-full bg-[var(--accent)]">Click</button>
}`

  return (
    <AnimatePresence>
      {panelOpen && (
        <motion.aside
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          className="fixed right-0 top-0 h-full w-[420px] max-w-[92vw] bg-[var(--bg-soft)]/80 backdrop-blur-xl border-l border-white/10 p-6 overflow-y-auto z-40"
          role="dialog" aria-modal="true"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold">{active ?? "Project"}</h3>
            <button onClick={() => { setPanelOpen(false); setActive(null) }} className="px-3 py-1 rounded-full hover:bg-white/10">Close</button>
          </div>
          <p className="text-[color:var(--fg-muted)] mb-3">Detailed case study, links, and assets go here.</p>
          <div className="rounded-lg overflow-hidden">
            <SyntaxHighlighter language="tsx" style={vscDarkPlus} customStyle={{ background: "rgba(0,0,0,0.35)"}}>
              {code}
            </SyntaxHighlighter>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
