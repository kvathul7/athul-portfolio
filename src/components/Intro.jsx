import Reveal from './Reveal'
import { editorial, intro, profile } from '../data/content'

export default function Intro() {
  return (
    <section className="bg-paper">
      <div className="shell grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        {/* Quick facts in a browser window — text only, the portrait lives in the hero */}
        <Reveal className="order-2 lg:order-none lg:col-span-5">
          <div className="card mx-auto max-w-[440px] overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-line bg-cream px-3 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-3 font-mono text-[11px] text-faint">about-athul.json</span>
            </div>
            <dl className="divide-y divide-line">
              {editorial.meta.map((m) => (
                <div key={m.k} className="flex items-baseline justify-between gap-4 px-5 py-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-faint">{m.k}</dt>
                  <dd className="text-right font-display text-lg uppercase tracking-[0.03em]">{m.v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-1.5 border-t border-line bg-sky-soft px-5 py-4">
              {profile.roles.map((r) => (
                <span key={r} className="chip">{r}</span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <h2 className="script text-[clamp(3rem,6vw,4.6rem)]">{intro.greeting}</h2>
          <p className="mt-6 max-w-[38rem] text-[17px] leading-relaxed text-ink/85">
            <strong className="font-bold">{intro.lead}</strong> {intro.leadRest}
          </p>
          <p className="mt-4 max-w-[38rem] text-[17px] leading-relaxed text-ink/85">{intro.second}</p>
          <p className="mt-4 max-w-[38rem] text-[15px] leading-relaxed text-muted">
            {profile.about[2]}
          </p>

          {/* Places I've worked and trained, plus my own product mark */}
          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-lg bg-ink p-3">
            {intro.logos.map((l) => (
              <span key={l.alt} className="flex h-12 items-center rounded-md bg-white px-4">
                <img src={l.src} alt={l.alt} loading="lazy" className="h-8 w-auto max-w-[130px] object-contain" />
              </span>
            ))}
            <span className="px-2 font-display text-sm uppercase tracking-[0.08em] text-white/80">
              {profile.location}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
