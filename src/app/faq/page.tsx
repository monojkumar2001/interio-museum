
import { PageShell, Cta, card, h2, body } from "@/components/page-shell";
import { FAQS } from "@/config";
export const metadata={title:"FAQ — Interio Museum"};
export default function Faq(){return <PageShell eyebrow="Questions" title="Cost, time, warranty.">
 {FAQS.map(f=><div key={f.q} className={card}><h2 className={h2}>{f.q}</h2><p className={body}>{f.a}</p></div>)}<Cta/></PageShell>}
