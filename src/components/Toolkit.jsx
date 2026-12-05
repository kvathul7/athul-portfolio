import Reveal from './Reveal'
import { certification, education, profile, skills } from '../data/content'

export default function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-20 bg-paper">
      <div className="shell grid grid-cols-1 gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        {/* Left column: certification, portrait arch, education */}
        <div className="lg:col-span-4">
          <Reveal>
            <span className="pill">Certification</span>
            <div className="card mt-4 flex items-center gap-4 p-4">
              <span className="flex h-12 shrink-0 items-center rounded-md bg-white px-2">
                <img src={certification.logo} alt="" loading="lazy" className="h-8 w-auto max-w-[110px] object-contain" />
              </span>
              <div>
                <p className="text-[14px] font-bold leading-snug">{certification.name}</p>
                <p className="text-[12px] text-muted">
                  {certification.issuer} · {certification.duration} · {certification.status}
                </p>
              </div>
            </div>
          </Reveal>


          <Reveal delay={0.12}>
            <div className="mt-10">
              <span className="pill">Education</span>
              <ul className="mt-4 space-y-3">
                {education.map((e) => (
                  <li key={`${e.school}-${e.detail}`} className="card flex items-center justify-between gap-4 px-4 py-3">
                    <div>
                      <p className="text-[14px] font-bold leading-snug">{e.detail}</p>
                      <p className="text-[12px] text-muted">
                        {e.school}
                        {e.period ? ` · ${e.period}` : ''}
                      </p>
                    </div>
                    <span className="font-display text-xl">{e.result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Right column: the toolkit */}
        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="display text-right text-[clamp(3rem,7vw,5.4rem)]">
              Developer &amp;
              <br />
              Creator Toolkit
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={(i % 2) * 0.06}>
                <div className="h-full overflow-hidden rounded-lg border-2 border-ink bg-cream">
                  <p className="panel-head rounded-none">{g.group}</p>
                  <ul className="flex flex-wrap gap-1.5 p-4">
                    {g.items.map((it) => (
                      <li key={it} className="chip">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
