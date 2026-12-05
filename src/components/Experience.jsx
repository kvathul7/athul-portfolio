import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { experience, impact } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <div className="shell py-20 lg:py-28">
        <Reveal>
          <h2 className="display text-center text-[clamp(2.8rem,7vw,5.2rem)]">Experience</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08}>
              <article className="h-full overflow-hidden rounded-lg border-2 border-ink bg-paper">
                <p className="panel-head rounded-none">{job.kind}</p>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl uppercase leading-none">{job.company}</h3>
                      <p className="mt-2 text-[14px] font-semibold">{job.role}</p>
                      <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
                        {job.location} · {job.period}
                      </p>
                    </div>
                    {job.logo && (
                      <span className="flex h-14 shrink-0 items-center rounded-md border border-line bg-white px-3">
                        <img src={job.logo} alt="" loading="lazy" className="h-9 w-auto max-w-[120px] object-contain" />
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>

                  {job.site && (
                    <a
                      href={job.site}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] hover:text-sky"
                    >
                      {job.siteLabel} <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Measured figures */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {impact.map((m, i) => (
            <Reveal key={m.head} delay={i * 0.06}>
              <div className="h-full overflow-hidden rounded-lg border-2 border-ink bg-paper">
                <p className="panel-head rounded-none !text-[10px]">{m.head}</p>
                <div className="p-5 text-center">
                  <p className="font-display text-[clamp(2rem,4vw,2.8rem)] leading-none">{m.value}</p>
                  <p className="mt-2 text-[12px] leading-snug text-muted">{m.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
