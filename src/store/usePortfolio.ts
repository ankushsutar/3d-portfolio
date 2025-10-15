import { create } from "zustand"
import * as THREE from "three"

export type Waypoint = {
  id: string
  title: string
  subtitle: string
  position: THREE.Vector3
  color?: string
}

const R = 5
const waypoints: Waypoint[] = [
  { id: "about", title: "About Me", subtitle: "Skills & Experience", position: new THREE.Vector3(R, 0.5, 0), color: "#7F56D9" },
  { id: "services", title: "Services", subtitle: "Offerings & Capabilities", position: new THREE.Vector3(-R*0.5, 0.5, R*0.866), color: "#ff1f8b" },
  { id: "projects", title: "Portfolio", subtitle: "Selected Work", position: new THREE.Vector3(-R*0.5, 0.5, -R*0.866), color: "#22D3EE" },
  { id: "testimonials", title: "Testimonials", subtitle: "Client Feedback", position: new THREE.Vector3(0, 0.5, -R*1.1), color: "#F59E0B" },
  { id: "blog", title: "Insights", subtitle: "Articles & Updates", position: new THREE.Vector3(0, 0.5, R*1.1), color: "#34D399" },
  { id: "contact", title: "Contact", subtitle: "Get in touch", position: new THREE.Vector3(-R*1.2, 0.5, 0), color: "#EAB308" },
]

type PortfolioState = {
  waypoints: Waypoint[]
  active: string | null
  setActive: (id: string | null) => void
}
export const usePortfolio = create<PortfolioState>((set) => ({
  waypoints,
  active: null,
  setActive: (id) => set({ active: id }),
}))
