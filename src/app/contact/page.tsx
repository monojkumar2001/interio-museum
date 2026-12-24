import { PageShell, h2, body } from "@/components/page-shell";
import { BRAND, SOCIALS } from "@/config";

export const metadata = { title: "Book a Consultation — Interio Museum" };
const input =
  "w-full border border-ink/20 bg-transparent px-4 py-3 text-sm font-light outline-none focus:border-clay";
const mapQuery = encodeURIComponent(
  "Deep Apartment, 12/9, Iswar Choudhury Rd, Khardah Station, Opp Muthut Finance Building"
);

export default function Contact() {
  return (
    <PageShell
      eyebrow="Begin"
      title="Book a consultation."
      intro="Tell us how you want to live. Visit the studio, message us on WhatsApp, or send an enquiry below."
    >
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <form className="space-y-5" action={`mailto:${BRAND.email}`} method="post" encType="text/plain">
          <input required name="name" placeholder="Your name" className={input} />
          <input required type="email" name="email" placeholder="Email" className={input} />
          <input name="phone" placeholder="Phone / WhatsApp" className={input} />
          <select name="service" className={input}>
            <option>Living Room</option>
            <option>Bedroom</option>
            <option>Kitchen</option>
            <option>Full Home</option>
            <option>Office</option>
          </select>
          <textarea name="message" rows={5} placeholder="Tell us about your space…" className={input} />
          <button className="min-h-[52px] w-full border border-ink/25 px-6 py-4 text-[11px] uppercase tracking-[0.3em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso sm:w-auto sm:px-9 sm:tracking-[0.35em]">
            Send enquiry →
          </button>
        </form>
        <div>
          <h2 className={h2}>Studio</h2>
          <p className={body}>
            <a href={`mailto:${BRAND.email}`} className="break-all py-1 hover:text-clay">{BRAND.email}</a>
            <br />
            WhatsApp:{" "}
            <a href={BRAND.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-clay">
              {BRAND.whatsapp}
            </a>
            <br />
            {BRAND.address}
          </p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.35em] text-clay">Follow us</p>
          <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center text-sm font-light hover:text-clay">
                  {s.name} <span aria-hidden className="ml-1.5">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 border border-ink/25 px-7 py-3.5 text-[11px] uppercase tracking-[0.35em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso"
          >
            Chat on WhatsApp <span aria-hidden>→</span>
          </a>
          <div className="mt-8 overflow-hidden border border-ink/12">
            <iframe
              title="Interio Museum studio location — Khardah Station area"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="aspect-[4/3] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-[44px] items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-clay hover:text-ink sm:tracking-[0.35em]"
          >
            Get Directions <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </PageShell>
  );
}
