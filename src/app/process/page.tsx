
import { PageShell, Cta, card, h2, body } from "@/components/page-shell";
import { PROCESS_STEPS } from "@/config";
export const metadata={title:"Process — Interio Museum"};
export default function Process(){return <PageShell eyebrow="The method" title="From consultation to handover.">
 {PROCESS_STEPS.map(s=><div key={s.n} className={`${card} flex gap-8`}><span className="font-demeure text-clay">{s.n}</span><div><h2 className={h2}>{s.name}</h2><p className={body}>{s.copy}</p></div></div>)}<Cta/></PageShell>}
