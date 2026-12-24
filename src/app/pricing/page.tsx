import { pageMetadata } from "@/lib/seo";

import { PageShell, Cta, h2, body } from "@/components/page-shell";
import { PACKAGES } from "@/config";
export const metadata = pageMetadata({
  title: "Interior Design Pricing ₹ per sq ft | Interio Museum",
  description:
    "Clear home interior pricing in Indian Rupees: single room, full home and office packages from ₹1,450 per sq ft in Kolkata. Budget agreed in writing before work.",
  path: "/pricing",
});
export default function Pricing(){return <PageShell eyebrow="Packages" title="Clear ranges, agreed early." intro="Indicative pricing in Indian Rupees (₹) per sq ft — final budget is agreed in writing before work begins.">
 <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10">{PACKAGES.map(p=><div key={p.name} className="border border-ink/12 bg-plaster-deep p-7 sm:p-9"><h2 className={h2}>{p.name}</h2><p className="mt-5 font-demeure text-[1.7rem] font-light leading-snug text-clay lg:text-3xl">{p.price}</p><p className={body}>{p.copy}</p><ul className="mt-6 space-y-3 text-sm font-light text-stone">{p.points.map(x=><li key={x}>— {x}</li>)}</ul></div>)}</div><Cta/></PageShell>}
