import { pageMetadata } from "@/lib/seo";

import { PageShell, Cta, card, h2, body } from "@/components/page-shell";
import { FAQS } from "@/config";
export const metadata = pageMetadata({
  title: "Interior Design FAQ — Cost, Time, Warranty | Interio Museum",
  description:
    "Home interior cost in ₹ per sq ft, project timelines, warranty and where we work in Kolkata and West Bengal — answers from Interio Museum, Khardah.",
  path: "/faq",
});
export default function Faq(){return <PageShell eyebrow="Questions" title="Cost, time, warranty.">
 {FAQS.map(f=><div key={f.q} className={card}><h2 className={h2}>{f.q}</h2><p className={body}>{f.a}</p></div>)}<Cta/></PageShell>}
