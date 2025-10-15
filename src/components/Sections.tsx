"use client"
import { motion } from "framer-motion"

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } }

export default function Sections() {
  return (
    <>
      <section id="about" className="section">
        <div className="container">
          <motion.div {...fade} transition={{ duration: 0.6 }}>
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Product-focused engineer crafting immersive web experiences.</p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="card p-6">
                <h3 className="font-semibold mb-1">Frontend</h3>
                <p className="text-[color:var(--fg-muted)] text-sm">React, Next.js, TypeScript, Tailwind</p>
              </div>
              <div className="card p-6">
                <h3 className="font-semibold mb-1">3D & Motion</h3>
                <p className="text-[color:var(--fg-muted)] text-sm">Three.js, R3F, Shaders, Framer Motion</p>
              </div>
              <div className="card p-6">
                <h3 className="font-semibold mb-1">Backend</h3>
                <p className="text-[color:var(--fg-muted)] text-sm">Node, APIs, Edge, Databases</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="section bg-[var(--bg-soft)]">
        <div className="container">
          <motion.div {...fade} transition={{ duration: 0.6 }}>
            <h2 className="section-title">Services</h2>
            <p className="section-subtitle">Design-to-code. Performance. Delightful interactivity.</p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: "3D Websites", desc: "Interactive R3F scenes, product viewers, WebGL shaders." },
                { title: "UI Engineering", desc: "Design systems, accessible components, motion." },
                { title: "Performance", desc: "Lighthouse, Core Web Vitals, SSR/SSG, caching." },
              ].map((s) => (
                <div key={s.title} className="card p-6 hover:scale-[1.01] transition-transform">
                  <h3 className="font-semibold mb-2">{s.title}</h3>
                  <p className="text-[color:var(--fg-muted)] text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container">
          <motion.div {...fade} transition={{ duration: 0.6 }}>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">Dynamic gallery with hover animations.</p>
            <div className="grid md:grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map((i) => (
                <a key={i} href="#home" className="group card overflow-hidden">
                  <div className="h-40 bg-gradient-to-tr from-[var(--accent)] to-[var(--bg-soft)] opacity-80 group-hover:opacity-100 transition" />
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">Case Study {i}</h3>
                    <p className="text-[color:var(--fg-muted)] text-sm">Short description with impact.</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="testimonials" className="section bg-[var(--bg-soft)]">
        <div className="container">
          <motion.div {...fade} transition={{ duration: 0.6 }}>
            <h2 className="section-title">Testimonials</h2>
            <p className="section-subtitle">What clients say</p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { q: "A rare blend of engineering and design. The 3D UX stands out.", a: "— Product Lead" },
                { q: "Exceeded expectations for performance and aesthetics.", a: "— CTO" },
                { q: "Transformative UI. Our conversions skyrocketed.", a: "— Founder" },
              ].map((t) => (
                <div key={t.q} className="card p-6">
                  <p className="mb-2">"{t.q}"</p>
                  <p className="text-[color:var(--fg-muted)] text-sm">{t.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="blog" className="section">
        <div className="container">
          <motion.div {...fade} transition={{ duration: 0.6 }}>
            <h2 className="section-title">Insights</h2>
            <p className="section-subtitle">Recent articles and notes</p>
            <div className="grid md:grid-cols-3 gap-4">
              {[1,2,3].map((i) => (
                <a key={i} href="#" className="card p-4 hover:scale-[1.01] transition">
                  <div className="h-32 rounded-lg mb-3 bg-gradient-to-tr from-[var(--brand)]/60 to-[var(--accent)]/50" />
                  <h3 className="font-semibold">Article Title {i}</h3>
                  <p className="text-[color:var(--fg-muted)] text-sm">A short excerpt to entice reading.</p>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="section bg-[var(--bg-soft)]">
        <div className="container">
          <motion.div {...fade} transition={{ duration: 0.6 }}>
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">Let's build something outstanding together</p>
            <form className="grid md:grid-cols-2 gap-4 card p-6" onSubmit={(e) => { e.preventDefault(); alert("Thanks! I'll get back to you soon."); }}>
              <input className="px-3 py-2 rounded bg-transparent border border-white/10" placeholder="Name" required />
              <input className="px-3 py-2 rounded bg-transparent border border-white/10" placeholder="Email" type="email" required />
              <input className="md:col-span-2 px-3 py-2 rounded bg-transparent border border-white/10" placeholder="Subject" />
              <textarea className="md:col-span-2 px-3 py-2 rounded bg-transparent border border-white/10" placeholder="Message" rows={5} required />
              <button className="justify-self-start mt-2 px-5 py-2 rounded-full bg-[var(--accent)] hover:bg-[#e0127e] transition">Send</button>
            </form>
            <div className="mt-4 text-sm text-[color:var(--fg-muted)]">Or reach me on social: @yourhandle</div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
