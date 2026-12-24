
import { PageShell, Cta, card, h2, body } from "@/components/page-shell";
import { STATS, BRAND } from "@/config";
export const metadata = { title: "About the Studio — Interio Museum" };
export default function About(){return <PageShell eyebrow="The studio" title="A home, composed." intro={`${BRAND.name} is a fictional interior-architecture studio template. We design the emptiness first, then everything the emptiness deserves.`}>
 <div className="grid gap-12 md:grid-cols-2">
  <div className={card}><h2 className={h2}>Who we are</h2><p className={body}>Designers, architects and makers working between {BRAND.city} — proportion, light and a few things chosen well. Replace this with your real studio story.</p></div>
  <div className={card}><h2 className={h2}>The team</h2><p className={body}>Principal designer · Interior architect · Joinery lead · Lighting designer. Add real names, photos and roles before launch.</p></div>
 </div>
 <div className="mt-16 grid gap-y-12 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:grid-cols-4">{STATS.items.map(s=><div key={s.label}><span className="font-demeure text-5xl font-light">{s.value}<span className="text-clay">{s.suffix}</span></span><p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-stone">{s.label}</p></div>)}</div>
 <Cta/></PageShell>}
