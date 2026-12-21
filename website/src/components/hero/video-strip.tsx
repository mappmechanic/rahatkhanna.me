import { DomainPoster } from "@/components/hero/domain-poster";
import { ledger, shortVideoHref } from "@/content/ledger";

export function VideoStrip() {
  return (
    <section id="series" className="relative bg-[#070b14] px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">{ledger.plannedSeries.title}</h2>
          <div className="flex gap-3 text-sm text-slate-300">
            <a href={ledger.channels.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              YouTube
            </a>
            <a href={ledger.channels.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href={ledger.channels.x} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              X
            </a>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {ledger.plannedSeries.slots.map((slot) => (
            <article key={slot.id} className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
              <a href={shortVideoHref(slot.youtubeId)} target="_blank" rel="noopener noreferrer" className="block">
                <div className="aspect-[16/10] overflow-hidden">
                  <DomainPoster domain={slot.domain} />
                </div>
                <div className="px-4 pt-4">
                  <p className="text-sm font-medium text-white">{slot.title}</p>
                  <p className="mt-1 font-mission text-[11px] uppercase tracking-[0.18em] text-amber-200/80">{slot.pill}</p>
                </div>
              </a>
              <div className="flex gap-3 px-4 pb-4 pt-3 text-xs text-slate-400">
                <a href={ledger.channels.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  YouTube
                </a>
                <a href={ledger.channels.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  LinkedIn
                </a>
                <a href={ledger.channels.x} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  X
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
