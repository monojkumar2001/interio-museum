import { pageMetadata } from "@/lib/seo";

import { PageShell, Cta, card, h2, body } from "@/components/page-shell";
import { PROCESS_STEPS } from "@/config";
export const metadata = pageMetadata({
  title: "Our Interior Design Process | Interio Museum Kolkata",
  description:
    "From consultation to handover in five steps — concept, drawings, materials, budget in ₹, build and styling. See how Interio Museum designs homes in Kolkata.",
  path: "/process",
});
export default function Process(){return <PageShell eyebrow="The method" title="From consultation to handover.">
 {PROCESS_STEPS.map(s=><div key={s.n} className={`${card} flex gap-8`}><span className="font-demeure text-clay">{s.n}</span><div><h2 className={h2}>{s.name}</h2><p className={body}>{s.copy}</p></div></div>)}<Cta/></PageShell>}
