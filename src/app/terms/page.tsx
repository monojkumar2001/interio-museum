import { pageMetadata } from "@/lib/seo";

import { PageShell } from "@/components/page-shell";
import { BRAND } from "@/config";
export const metadata = pageMetadata({
  title: "Terms of Service | Interio Museum",
  description:
    "Terms of service for Interio Museum interior design projects in Kolkata — scope, budget, timeline, payment and warranty agreed in writing before work begins.",
  path: "/terms",
});
export default function Page(){return <PageShell eyebrow="Legal" title="Terms." intro="Template text for the fictional Interio Museum studio — have a lawyer review and replace with your real policy before launch.">
 <div className="max-w-2xl space-y-8 text-sm font-light leading-relaxed text-stone">
  <p>{BRAND.name} collects only the details you send through the consultation form — name, email, phone and project notes — to reply to your enquiry.</p>
  <p>Project scope, budget range, timeline, payment schedule and warranty are agreed in writing before work begins. Designs remain the studio's intellectual property until paid for in full.</p>
  <p>Questions: {BRAND.email} · {BRAND.city}.</p>
 </div></PageShell>}
