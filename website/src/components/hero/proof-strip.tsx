import { ledger } from "@/content/ledger";

const appleLabels = ["Apple Music", "Classical", "App Store"];

export function ProofStrip() {
  return (
    <section id="proof" className="border-y border-white/10 bg-[#05070d] px-5 py-10 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3">
        {ledger.proof.map((item) => {
          const content = (
            <>
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{item.line}</p>
              {item.hrefs ? (
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-cyan-200">
                  {item.hrefs.map((href, index) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {appleLabels[index]}
                    </a>
                  ))}
                </div>
              ) : null}
            </>
          );

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 transition hover:border-white/25"
              >
                {content}
              </a>
            );
          }

          return (
            <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
