import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Instagram } from 'lucide-react'
import Reveal from './Reveal'
import { aiShowcase, profile, skills } from '../data/content'

export default function AiVideo() {
  const reduced = useReducedMotion()
  const tools = [
    ...(skills.find((s) => s.group === 'AI Content')?.items ?? []),
    ...(skills.find((s) => s.group === 'Video & Voice')?.items ?? []),
  ]

  return (
    <section id="ai-video" className="scroll-mt-20">
      <div className="shell py-20 lg:py-28">
        <Reveal>
          <div className="relative text-center">
            <span className="script absolute left-1/2 top-0 z-10 -translate-x-[95%] -translate-y-[45%] text-[clamp(2.6rem,6vw,4.4rem)]">
              Additional
            </span>
            <h2 className="display pt-[0.3em] text-[clamp(3rem,8vw,6rem)]">AI Video</h2>
            <p className="mx-auto mt-3 max-w-[40rem] text-[15px] leading-relaxed text-muted">
              Alongside development, I create AI-generated video content — scripts, visuals, voice-overs and
              edits — mostly in Malayalam and English.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          {/* Small featured clip */}
          <Reveal className="md:col-span-4">
            <a
              href={profile.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative mx-auto block w-[190px] overflow-hidden rounded-2xl border-[6px] border-ink bg-black shadow-pop"
              aria-label={`${aiShowcase.title} — more on Instagram`}
            >
              <video
                src={aiShowcase.video}
                poster={aiShowcase.poster}
                muted
                loop
                playsInline
                autoPlay={!reduced}
                preload="metadata"
                width="360"
                height="640"
                className="block aspect-[9/16] w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-10">
                <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-white/80">
                  Preview
                </span>
                <span className="block font-display text-lg uppercase leading-tight text-white">
                  {aiShowcase.title}
                </span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-8">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-faint">Featured short</p>
            <h3 className="mt-2 font-display text-4xl uppercase">{aiShowcase.title}</h3>
            <p className="mt-2 text-[15px] text-muted">{aiShowcase.caption}</p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <a
              href={profile.instagram}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-ink bg-gradient-to-r from-pink via-tang to-lime px-6 py-3 font-display text-lg uppercase tracking-[0.04em] shadow-pop transition hover:-translate-y-0.5"
            >
              <Instagram size={20} aria-hidden="true" />
              More reels @{profile.instagramHandle}
              <ArrowUpRight size={18} aria-hidden="true" className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
