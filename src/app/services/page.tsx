
import { PageShell, Cta, card, h2, body } from "@/components/page-shell";
import { SERVICES } from "@/config";
export const metadata={title:"Services — Interio Museum"};
export default function Services(){return <PageShell eyebrow="Services" title="Rooms we compose." intro="Living room, bedroom, kitchen, full home and office — one discipline across every space.">
 <div className="grid gap-x-12 md:grid-cols-2">{SERVICES.map(s=><div key={s.name} className={card}><h2 className={h2}>{s.name}</h2><p className={body}>{s.copy}</p><ul className="mt-5 space-y-2 text-[11px] uppercase tracking-[0.25em] text-clay">{s.points.map(p=><li key={p}>{p}</li>)}</ul></div>)}</div><Cta/></PageShell>}
