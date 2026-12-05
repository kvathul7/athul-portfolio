import Section from './Section'
import Reveal from './Reveal'
import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Instagram, Sparkles } from 'lucide-react'
import { aiShowcase, editorial, profile, skills } from '../data/content'

/** Small, muted preview of one AI video, linking out to the full work on Instagram. */
function AiShowcase() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  return (
    <div className="mt-12 border-t border-line pt-8">
      <p className="flex items-center gap-2 label-accent">
        <Sparkles size={12} aria-hidden="true" />
        AI video creation
      </p>
      <div className="mt-5 flex items-start gap-5">
        <a
          href={profile.instagram}
          target="_blank"
          rel="noreferrer"
          className="group relative block w-[132px] shrink-0 overflow-hidden border border-line bg-black sm:w-[150px]"
          aria-label={`${aiShowcase.title} — watch more on Instagram`}
        >
          <video
            ref={ref}
            src={aiShowcase.video}
            poster={aiShowcase.poster}
            muted
            loop
            playsInline
            autoPlay={!reduced}
            preload="metadata"
            width="360"
            height="640"
            className="block aspect-[9/16] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5 pt-8 text-[9.5px] uppercase tracking-label text-white/90">
            Preview
          </span>
        </a>
        <div className="min-w-0">
          <p className="font-serif text-lg leading-snug">{aiShowcase.title}</p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{aiShowcase.caption}</p>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noreferrer"
            className="group mt-5 inline-flex items-center gap-2 border border-line px-3 py-2 text-[11px] uppercase tracking-wider2 text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <Instagram size={13} aria-hidden="true" />
            @{profile.instagramHandle}
            <ArrowUpRight size={12} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <p className="mt-3 text-[11.5px] text-faint">More AI reels on Instagram</p>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <Section
      id="skills"
      titleTop="Skills &"
      titleBottom="Expertise"
      lede="Engineering stack and creative toolkit, grouped by where they sit — not ranked by a made-up percentage."
    >
      <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-14">
        {/* Pull quote */}
        <Reveal className="lg:col-span-4">
          <figure className="lg:sticky lg:top-28">
            <span
              aria-hidden="true"
              className="block font-serif text-6xl leading-none text-accent/40"
            >
              &ldquo;
            </span>
            <blockquote className="mt-2 font-serif text-[1.4rem] leading-[1.45] text-ink sm:text-[1.6rem]">
              {editorial.pullQuote}
            </blockquote>
            <AiShowcase />
          </figure>
        </Reveal>

        {/* Skill groups as an editorial index */}
        <div className="lg:col-span-8">
          <div className="border-t border-line">
            {skills.map((group, i) => (
              <Reveal key={group.group} delay={i * 0.05}>
                <div className="grid grid-cols-1 gap-y-4 border-b border-line py-7 sm:grid-cols-12 sm:gap-x-8">
                  <div className="sm:col-span-3">
                    <p className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="label-ink">{group.group}</span>
                    </p>
                    {/* Level note — keeps self-taught extras honestly labelled
                        rather than sitting alongside the core stack unmarked. */}
                    {group.note && (
                      <p className="mt-2 pl-[26px] font-serif text-[13px] italic text-faint">
                        {group.note}
                      </p>
                    )}
                  </div>
                  <ul className="flex flex-wrap gap-2 sm:col-span-9">
                    {group.items.map((item) => (
                      <li key={item} className="tag !text-ink">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
