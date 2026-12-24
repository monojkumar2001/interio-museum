
import { PageShell } from "@/components/page-shell";
import { BRAND } from "@/config";
export const metadata={title:"Privacy Policy — Interio Museum"};
export default function Page(){return <PageShell eyebrow="Legal" title="Privacy Policy." intro="Template text for the fictional Interio Museum studio — have a lawyer review and replace with your real policy before launch.">
 <div className="max-w-2xl space-y-8 text-sm font-light leading-relaxed text-stone">
  <p>{BRAND.name} collects only the details you send through the consultation form — name, email, phone and project notes — to reply to your enquiry.</p>
  <p>Project scope, budget range, timeline, payment schedule and warranty are agreed in writing before work begins. Designs remain the studio's intellectual property until paid for in full.</p>
  <p>Questions: {BRAND.email} · {BRAND.city}.</p>
 </div></PageShell>}
