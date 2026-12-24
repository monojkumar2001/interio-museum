
import type { ReactNode } from "react";
export function PageShell({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <main className="bg-plaster px-6 pb-[14vh] pt-36 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.3em] text-clay sm:tracking-[0.4em]"><span className="h-px w-10 bg-clay/50" /> {eyebrow}</p>
        <h1 className="max-w-3xl font-demeure text-[clamp(2.4rem,6vw,4.5rem)] font-light leading-[1.04]">{title}</h1>
        {intro ? <p className="mt-7 max-w-xl text-sm font-light leading-relaxed text-stone">{intro}</p> : null}
        <div className="mt-16">{children}</div>
      </div>
    </main>
  );
}
export const card = "border-t border-ink/12 py-9";
export const h2 = "font-demeure text-2xl font-light md:text-3xl";
export const body = "mt-4 max-w-lg text-sm font-light leading-relaxed text-stone";
export function Cta() {
  return <a href="/contact" className="mt-14 inline-flex min-h-[52px] max-w-full items-center justify-center gap-3 border border-ink/25 px-6 py-4 text-center text-[11px] uppercase tracking-[0.25em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso sm:px-9 sm:tracking-[0.35em]">Book a consultation <span aria-hidden>→</span></a>;
}
