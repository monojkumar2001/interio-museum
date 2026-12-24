import { pageMetadata } from "@/lib/seo";

import { PageShell, Cta, card, body } from "@/components/page-shell";
import { TESTIMONIALS } from "@/config";
export const metadata = pageMetadata({
  title: "Client Reviews | Interio Museum Interior Design Kolkata",
  description:
    "What clients say about Interio Museum home interior design in Kolkata — composed rooms, clear budgets and calm process. Read reviews and start your project.",
  path: "/testimonials",
});
export default function Reviews(){return <PageShell eyebrow="Reviews" title="What clients say." intro="Sample reviews for the template — replace with real, permissioned testimonials before launch.">
 <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">{TESTIMONIALS.map(t=><figure key={t.quote} className={card}><blockquote className="font-demeure text-2xl font-light leading-snug">“{t.quote}”</blockquote><figcaption className={body}>{t.name}<br/><span className="text-[11px] uppercase tracking-[0.25em]">{t.detail}</span></figcaption></figure>)}</div><Cta/></PageShell>}
