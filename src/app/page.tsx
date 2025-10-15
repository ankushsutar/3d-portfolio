import Experience from "@/scene/Experience"
import Sections from "@/components/Sections"

export default function Page() {
  return (
    <main>
      {/* Hero with full-screen 3D */}
      <section id="home" className="h-screen relative">
        <Experience />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent to-[rgba(10,11,16,0.8)]" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-sm opacity-80">Scroll to explore</div>
      </section>

      {/* Content Sections */}
      <Sections />
    </main>
  )
}
