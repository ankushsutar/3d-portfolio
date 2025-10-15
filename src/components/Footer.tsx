export default function Footer() {
  return (
    <footer className="section bg-[var(--bg-soft)]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm opacity-70">© {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <div className="flex gap-3 text-sm opacity-80">
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
