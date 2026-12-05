import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/content'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/90 shadow-[0_1px_0_rgba(18,18,18,0.08)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="shell flex h-[72px] items-center justify-between" aria-label="Primary">
        <a href="#top" className="font-display text-xl uppercase tracking-[0.04em]">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="font-display text-[15px] uppercase tracking-[0.06em] text-ink/85 transition hover:text-sky"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full border-2 border-ink px-5 py-1.5 font-display text-sm uppercase tracking-[0.06em] transition hover:bg-ink hover:text-cream lg:inline-flex"
        >
          Resume
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 top-[72px] z-40 bg-cream lg:hidden">
          <ul className="shell flex flex-col pt-6">
            {nav.map((n) => (
              <li key={n.href} className="border-b border-line">
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-display text-3xl uppercase"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-8">
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-select">
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
