import Reveal from './Reveal'
import { workIncludes } from '../data/content'

const TILE_BG = {
  lime: 'bg-lime',
  tang: 'bg-tang',
  cornflower: 'bg-cornflower',
  pink: 'bg-pink',
}

/** Typographic mini-poster for areas that have no screenshot of their own. */
function Tile({ tile }) {
  return (
    <div className={`flex h-full flex-col justify-between p-5 ${TILE_BG[tile.color]}`}>
      <p className="font-display text-3xl uppercase leading-none">{tile.heading}</p>
      <ul className="space-y-1.5">
        {tile.items.map((it) => (
          <li
            key={it}
            className="rounded-md bg-white/70 px-2.5 py-1 font-mono text-[11.5px] text-ink/85 backdrop-blur-sm"
          >
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function WorkIncludes() {
  return (
    <section id="work" className="scroll-mt-20">
      <div className="shell py-20 lg:py-28">
        <Reveal>
          <h2 className="display text-center text-[clamp(2.8rem,7vw,5.2rem)]">My Work Includes</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {workIncludes.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.07}>
              <article className="group">
                <div className="card aspect-[4/3] overflow-hidden transition duration-500 group-hover:-translate-y-1 group-hover:shadow-pop">
                  {w.image ? (
                    <img
                      src={w.image}
                      alt=""
                      loading="lazy"
                      className={`h-full w-full object-cover ${w.imagePos ?? 'object-left-top'}`}
                    />
                  ) : (
                    <Tile tile={w.tile} />
                  )}
                </div>
                <h3 className="mt-5 text-[15px] font-extrabold uppercase tracking-[0.04em]">{w.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{w.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
