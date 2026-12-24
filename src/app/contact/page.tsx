
import { PageShell, h2, body } from "@/components/page-shell";
import { BRAND } from "@/config";
export const metadata={title:"Book a Consultation — Interio Museum"};
const input="w-full border border-ink/20 bg-transparent px-4 py-3 text-sm font-light outline-none focus:border-clay";
export default function Contact(){return <PageShell eyebrow="Begin" title="Book a consultation." intro="Tell us how you want to live. This form is a template UI — connect it to your inbox or CRM before launch.">
 <div className="grid gap-16 md:grid-cols-[1.1fr_0.9fr]">
  <form className="space-y-5" action={`mailto:${BRAND.email}`} method="post" encType="text/plain">
   <input required name="name" placeholder="Your name" className={input}/><input required type="email" name="email" placeholder="Email" className={input}/>
   <input name="phone" placeholder="Phone / WhatsApp" className={input}/>
   <select name="service" className={input}><option>Living Room</option><option>Bedroom</option><option>Kitchen</option><option>Full Home</option><option>Office</option></select>
   <textarea name="message" rows={5} placeholder="Tell us about your space…" className={input}/>
   <button className="border border-ink/25 px-9 py-4 text-[11px] uppercase tracking-[0.35em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso">Send enquiry →</button>
  </form>
  <div><h2 className={h2}>Studio</h2><p className={body}>{BRAND.email}<br/>Phone / WhatsApp: add your number<br/>{BRAND.city} — add your real address</p>
   <div className="mt-8 flex aspect-[4/3] items-center justify-center border border-ink/12 bg-espresso text-[11px] uppercase tracking-[0.35em] text-plaster/60">Map placeholder</div></div>
 </div></PageShell>}
