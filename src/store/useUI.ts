import { create } from "zustand"

type UIState = {
  theme: "dark" | "light"
  setTheme: (t: "dark" | "light") => void
  panelOpen: boolean
  setPanelOpen: (open: boolean) => void
}
export const useUI = create<UIState>((set) => ({
  theme: "dark",
  setTheme: (t) => set({ theme: t }),
  panelOpen: false,
  setPanelOpen: (panelOpen) => set({ panelOpen }),
}))
