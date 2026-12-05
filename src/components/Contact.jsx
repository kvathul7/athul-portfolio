import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail, Phone } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../data/content'

function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(t)
  }, [copied])

  return (
    <button
      type="button"
      onClick={async (e) => {
        e.preventDefault()
        try {
          await navigator.clipboard.writeText(value)
          setCopied(true)
        } catch {
          /* clipboard blocked — the value is still visible */
        }
      }}
      className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/20 transition hover:border-sky hover:text-sky"
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
    >
      {copied ? <Check size={15} className="text-sky" /> : <Copy size={15} />}
    </button>
  )
}

const rows = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: true },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, copy: true },
  { icon: Github, label: 'GitHub', value: profile.githubHandle, href: profile.github },
  { icon: Linkedin, label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin },
  { icon: Instagram, label: 'Instagram · AI video', value: `@${profile.instagramHandle}`, href: profile.instagram },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-ink text-cream">
      <div className="shell grid grid-cols-1 gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <span className="script absolute -top-[0.5em] left-1 z-10 text-[clamp(3rem,6vw,4.4rem)] text-sky-soft">
              Let&rsquo;s
            </span>
            <h2 className="display pt-[0.45em] text-[clamp(3.6rem,9vw,6.8rem)] text-cream">Connect</h2>
          </div>
          <p className="mt-5 max-w-[30rem] text-[15px] leading-relaxed text-cream/70">
            Open to Java, backend, frontend and full-stack developer roles, and AI content work. Based in{' '}
            {profile.location} — on-site, hybrid or remote. Email is the quickest way to reach me.
          </p>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 border-2 border-sky bg-sky px-7 py-3 font-display text-lg uppercase tracking-[0.04em] text-white transition hover:bg-transparent"
          >
            Download Resume <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="lg:col-span-7">
          <ul className="border-t border-cream/15">
            {rows.map(({ icon: Icon, label, value, href, copy }, i) => (
              <Reveal key={label} delay={i * 0.05} as="li">
                <div className="group relative flex items-center gap-5 border-b border-cream/15 py-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/10 text-sky-soft">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-cream/50">{label}</p>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="mt-0.5 block truncate text-lg font-semibold transition group-hover:text-sky-soft after:absolute after:inset-0 after:content-['']"
                    >
                      {value}
                    </a>
                  </div>
                  {copy ? (
                    <CopyButton value={value} label={label} />
                  ) : (
                    <ArrowUpRight size={18} aria-hidden="true" className="text-cream/50 transition group-hover:text-sky-soft" />
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
