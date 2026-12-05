import { motion, useReducedMotion } from 'framer-motion'
import { Github, Instagram, Linkedin, Mail, MousePointer2 } from 'lucide-react'
import { folders, profile } from '../data/content'

const EASE = [0.22, 1, 0.36, 1]

const FOLDER_BG = {
  pink: 'bg-pink',
  tang: 'bg-tang',
  cornflower: 'bg-cornflower',
  lime: 'bg-lime',
}

/** Desktop-style folder icon drawn in CSS: a tab plus a body, with a label under it. */
function Folder({ f, i }) {
  const bg = FOLDER_BG[f.color]
  return (
    <a
      href={f.href}
      className={`group absolute z-20 flex flex-col items-center gap-1 ${f.pos} animate-float`}
      style={{ animationDelay: `${i * 0.7}s` }}
    >
      <span className="relative block h-[46px] w-[60px] sm:h-[58px] sm:w-[76px]">
        <span className={`absolute left-0 top-0 h-3 w-7 rounded-t-md ${bg} brightness-95`} />
        <span
          className={`absolute inset-x-0 bottom-0 top-2 rounded-md ${bg} shadow-pop transition-transform duration-300 group-hover:-translate-y-1`}
        />
      </span>
      <span className="font-mono text-[10px] text-ink/80 sm:text-[11px]">{f.label}</span>
    </a>
  )
}

const socials = [
  { icon: Instagram, href: profile.instagram, label: 'Instagram' },
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Hero() {
  const reduced = useReducedMotion()
  const fade = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        }

  return (
    <section id="top" className="relative overflow-x-clip pt-[72px]">
      <div className="shell grid grid-cols-1 items-center gap-y-16 pb-20 pt-10 lg:grid-cols-12 lg:gap-x-10 lg:pb-28 lg:pt-16">
        {/* Left: headline */}
        <div className="lg:col-span-7">
          <motion.div {...fade(0.05)} className="relative">
            <span className="script absolute -top-[0.42em] left-[0.1em] z-10 text-[clamp(3.6rem,10vw,7.5rem)]">
              Java
            </span>
            <h1 className="display pt-[0.35em] text-[clamp(4.2rem,14vw,10rem)]">Portfolio</h1>
          </motion.div>

          <motion.p {...fade(0.2)} className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink/80">
            {profile.positioning}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-9">
            {/* Selection-box button, like an object picked on a design canvas. */}
            <a href="#contact" className="btn-select">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] -top-[7px] h-3 w-3 rounded-full border-2 border-sky bg-cream"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-[7px] -right-[7px] h-3 w-3 rounded-full border-2 border-sky bg-cream"
              />
              Let&rsquo;s Connect
            </a>
          </motion.div>

          <motion.ul {...fade(0.4)} className="mt-10 flex items-center gap-7">
            {socials.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="block text-ink transition hover:-translate-y-0.5 hover:text-sky"
                >
                  <Icon size={26} strokeWidth={1.8} />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right: portrait on a blue panel with folders around it */}
        <motion.div {...fade(0.15)} className="relative mx-auto w-full max-w-[400px] lg:col-span-5">
          <div className="relative px-10 sm:px-12">
            <div className="relative aspect-[9/10]">
              <img
                src={profile.photo}
                alt={profile.name}
                width="900"
                height="987"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-x-0 bottom-0 h-[96%] w-full object-contain object-bottom"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
                }}
              />
            </div>
            {folders.map((f, i) => (
              <Folder key={f.label} f={f} i={i} />
            ))}
          </div>
          <p className="relative mt-5 text-center font-display text-2xl uppercase tracking-[0.04em]">
            {profile.name}
            <MousePointer2
              size={22}
              aria-hidden="true"
              className="absolute -bottom-4 right-[22%] fill-cream text-ink"
            />
          </p>
        </motion.div>
      </div>
    </section>
  )
}
