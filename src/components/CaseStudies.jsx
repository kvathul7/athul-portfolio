import { ArrowUpRight, Github } from 'lucide-react'
import Reveal from './Reveal'
import { caseStudies, projects } from '../data/content'

function Gallery({ images, title }) {
  if (images.length <= 2) {
    return (
      <div className="grid grid-cols-1 gap-3">
        {images.map((src, i) => (
          <div key={src} className="card overflow-hidden">
            <img
              src={src}
              alt={i === 0 ? `${title} screen` : ''}
              loading="lazy"
              className="block w-full"
            />
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-3 gap-3">
      {images.map((src, i) => (
        <div key={src} className={`card overflow-hidden ${i === 0 ? 'col-span-3 aspect-[16/10]' : 'aspect-[4/3]'}`}>
          <img
            src={src}
            alt={i === 0 ? `${title} screen` : ''}
            loading="lazy"
            className="h-full w-full object-cover object-left-top transition duration-500 hover:scale-[1.04]"
          />
        </div>
      ))}
    </div>
  )
}

function Study({ c, flip }) {
  const project = projects.find((p) => p.repo === c.repo)
  return (
    <article className="grid grid-cols-1 items-start gap-10 border-t border-ink/10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
      <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <span className="pill">{c.tag}</span>
        <div className="mt-6">
          <Gallery images={c.gallery} title={c.title} />
        </div>
      </Reveal>

      <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <div className="relative">
          <span className="script absolute -top-[0.55em] left-1 z-10 text-[clamp(2.6rem,5vw,3.6rem)]">
            {c.script}
          </span>
          <h3 className="display pt-[0.5em] text-[clamp(3rem,6vw,4.6rem)]">{c.title}</h3>
        </div>
        <p className="mt-2 font-display text-xl uppercase tracking-[0.04em]">{c.subtitle}</p>
        <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">{c.meta}</p>

        <div className="mt-8 space-y-6">
          <div>
            <h4 className="text-right text-[13px] font-extrabold uppercase tracking-[0.06em]">The Challenge</h4>
            <p className="mt-2 text-right text-[14.5px] leading-relaxed text-muted">{c.challenge}</p>
          </div>
          <div>
            <h4 className="text-right text-[13px] font-extrabold uppercase tracking-[0.06em]">The Approach</h4>
            <p className="mt-2 text-right text-[14.5px] leading-relaxed text-muted">{c.approach}</p>
          </div>
        </div>

        {/* Process steps as outlined boxes */}
        <ol className="mt-8 grid grid-cols-4 gap-2">
          {c.steps.map((s, i) => (
            <li
              key={s}
              className="flex flex-col items-center gap-1.5 rounded-md border-2 border-ink bg-paper px-1 py-3 text-center"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-mono text-[11px] text-white">
                {i + 1}
              </span>
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.06em]">{s}</span>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-center text-[12px] font-extrabold uppercase tracking-[0.12em]">Result</p>
        <div className="mt-2 grid grid-cols-3 overflow-hidden rounded-full border-2 border-ink bg-sky-soft">
          {c.results.map((r, i) => (
            <div key={r.label} className={`px-2 py-2.5 text-center ${i > 0 ? 'border-l-2 border-ink' : ''}`}>
              <p className="font-display text-2xl leading-none">{r.value}</p>
              <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-ink/75">{r.label}</p>
            </div>
          ))}
        </div>

        {project && (
          <div className="mt-8 flex flex-wrap gap-1.5">
            {project.stack.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        )}

        <a
          href={c.repo}
          target="_blank"
          rel="noreferrer"
          className="group mt-8 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-display text-base uppercase tracking-[0.05em] transition hover:border-sky hover:text-sky"
        >
          <Github size={16} aria-hidden="true" />
          View source
          <ArrowUpRight size={16} aria-hidden="true" className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </article>
  )
}

export default function CaseStudies() {
  const nids = projects.find((p) => p.short === 'NIDS')
  return (
    <section id="case-study" className="scroll-mt-20 bg-paper">
      <div className="shell pb-20 pt-20 lg:pb-28 lg:pt-28">
        <Reveal>
          <h2 className="display text-center text-[clamp(2.8rem,7vw,5.2rem)]">Case Studies</h2>
        </Reveal>

        <div className="mt-12">
          {caseStudies.map((c, i) => (
            <Study key={c.id} c={c} flip={i % 2 === 1} />
          ))}
        </div>

        {/* Also built */}
        {nids && (
          <Reveal>
            <article className="card mt-4 grid grid-cols-1 gap-6 p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <span className="pill">Also built · {nids.year}</span>
                <h3 className="display mt-4 text-5xl">{nids.short}</h3>
                <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
                  Network Intrusion Detection · {nids.role}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14.5px] leading-relaxed text-muted">{nids.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {nids.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <a
                  href={nids.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-display uppercase tracking-[0.05em] transition hover:border-sky hover:text-sky"
                >
                  <Github size={16} aria-hidden="true" /> Source <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </section>
  )
}
