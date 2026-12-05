import { ArrowUp } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/60">
      <div className="shell flex flex-col gap-4 border-t border-cream/10 py-8 text-[12px] font-semibold uppercase tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.name}</p>
        <p>Java Full Stack · AI Content</p>
        <a href="#top" className="inline-flex items-center gap-2 transition hover:text-sky-soft">
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
