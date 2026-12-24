import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { BRAND, SOCIALS, FAQS } from "@/config";
import ContactForm from "./contact-form";

export const metadata = pageMetadata({
  title: "Contact Interio Museum | Interior Design Khardah Kolkata",
  description:
    "Contact Interio Museum in Khardah, Kolkata for home interior design. Call or WhatsApp +91 9330350328, email us, or book a free consultation today.",
  path: "/contact",
});

const mapQuery = encodeURIComponent(
  "Deep Apartment, 12/9, Iswar Choudhury Rd, Khardah Station, Opp Muthut Finance Building"
);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

const icons: Record<string, React.ReactNode> = {
  call: <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />,
  whatsapp: <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z" />,
  email: <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />,
  visit: <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />,
};

const quick = [
  { icon: "call", title: "Call us", detail: BRAND.whatsapp, action: "Tap to call", href: "tel:+919330350328", external: false },
  { icon: "whatsapp", title: "WhatsApp", detail: "Fastest reply", action: "Start chat", href: `${BRAND.whatsappHref}?text=${encodeURIComponent("Hello Interio Museum, I would like to know more about an interior project.")}`, external: true },
  { icon: "email", title: "Email", detail: BRAND.email, action: "Write to us", href: `mailto:${BRAND.email}`, external: false },
  { icon: "visit", title: "Visit studio", detail: "Khardah Station, platform 4 side", action: "Get directions", href: directions, external: true },
];

export default function Contact() {
  return (
    <main className="bg-plaster px-5 pb-28 pt-28 sm:px-8 md:px-10 lg:pb-[12vh] lg:pt-36">
      <div className="mx-auto max-w-[1400px]">
        {/* Warm hero */}
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.3em] text-clay sm:tracking-[0.4em]">
              <span className="h-px w-10 bg-clay/50" /> Begin · Khardah, Kolkata
            </p>
            <h1 className="font-demeure text-[clamp(2.5rem,7vw,4.6rem)] font-light leading-[1.04]">
              Let&apos;s talk about <em className="text-clay">your home.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-stone sm:text-lg">
              Tell us how you want to live — a room, a kitchen, or the whole home.
              Call, WhatsApp, visit the studio, or send the short form below.
              The first consultation is free and friendly.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5 text-sm">
              {["Free first consultation", "Clear ₹ budget in writing", "Reply on WhatsApp"].map((t) => (
                <li key={t} className="rounded-full border border-ink/15 bg-white/50 px-4 py-2 font-light">
                  <span className="mr-1.5 text-clay" aria-hidden>✓</span>{t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl">
            <Image src="/assets/img/project-1.jpg" alt="A warm, composed Interio Museum living room" width={1600} height={1000} priority className="aspect-[4/3] w-full object-cover lg:aspect-[5/4]" />
            <p className="absolute bottom-4 left-4 max-w-[85%] rounded-2xl bg-espresso/85 px-4 py-3 text-sm font-light text-plaster backdrop-blur">
              Studio near Khardah Station — walk in, or message us first.
            </p>
          </div>
        </section>

        {/* Quick contact cards */}
        <section aria-label="Quick contact" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {quick.map((q) => (
            <a
              key={q.title}
              href={q.href}
              {...(q.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group flex min-h-[132px] flex-col rounded-3xl border border-ink/10 bg-[#faf7f0] p-5 transition hover:-translate-y-0.5 hover:border-clay/50 hover:shadow-[0_20px_44px_-24px_rgba(26,22,17,0.4)] focus:outline-none focus:ring-4 focus:ring-clay/25"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clay/12 text-clay">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>{icons[q.icon]}</svg>
              </span>
              <span className="mt-4 font-demeure text-xl font-light">{q.title}</span>
              <span className="mt-1 break-all text-sm font-light text-stone">{q.detail}</span>
              <span className="mt-auto pt-3 text-sm font-medium text-clay">{q.action} <span aria-hidden>→</span></span>
            </a>
          ))}
        </section>

        {/* Form + studio info */}
        <section className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <ContactForm />

          <div className="space-y-6">
            <div className="rounded-3xl bg-espresso p-6 text-plaster sm:p-8">
              <h2 className="font-demeure text-2xl font-light">Visit the studio</h2>
              <address className="mt-4 text-[15px] font-light not-italic leading-relaxed text-plaster/85">
                Deep Apartment, 12/9, Iswar Choudhury Rd,<br />
                Nr Kharda Station (platform no 4 side),<br />
                Opp Muthut Finance Building.
              </address>
              <dl className="mt-6 space-y-3 border-t border-plaster/15 pt-6 text-[15px] font-light">
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-plaster/60">Opening hours</dt>
                  <dd className="text-right">Mon–Sat · 10 am – 7 pm<br /><span className="text-plaster/60">Sunday · by appointment</span></dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-plaster/60">Phone / WhatsApp</dt>
                  <dd><a href="tel:+919330350328" className="inline-flex min-h-[44px] items-center hover:text-clay-soft">{BRAND.whatsapp}</a></dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-plaster/60">Email</dt>
                  <dd><a href={`mailto:${BRAND.email}`} className="inline-flex min-h-[44px] items-center break-all hover:text-clay-soft">{BRAND.email}</a></dd>
                </div>
              </dl>
              <p className="mt-2 text-xs font-light text-plaster/50">Coming by train? We are on the platform 4 side of Khardah Station.</p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-ink/10">
              <iframe
                title="Interio Museum studio location — Khardah Station area"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="aspect-[4/3] w-full sm:aspect-[16/10]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a href={directions} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-ink/25 px-6 text-base font-medium transition hover:border-clay hover:bg-clay hover:text-white focus:outline-none focus:ring-4 focus:ring-clay/25">
              Get directions on Google Maps <span aria-hidden>↗</span>
            </a>

            <div className="rounded-3xl border border-ink/10 bg-[#faf7f0] p-6 sm:p-7">
              <h2 className="font-demeure text-2xl font-light">Follow our work</h2>
              <p className="mt-2 text-sm font-light text-stone">New rooms, materials and ideas — @interiomuseum everywhere.</p>
              <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="flex min-h-[52px] items-center justify-center gap-1.5 rounded-full border border-ink/15 px-3 text-sm font-medium transition hover:border-clay hover:bg-clay hover:text-white focus:outline-none focus:ring-4 focus:ring-clay/25">
                      {s.name}{s.href.startsWith("http") ? <span aria-hidden>↗</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Mini FAQ */}
        <section className="mt-16 lg:mt-24">
          <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-clay">Before you ask</p>
          <h2 className="font-demeure text-3xl font-light sm:text-4xl">Quick answers</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {FAQS.slice(0, 3).map((f) => (
              <details key={f.q} className="group rounded-3xl border border-ink/10 bg-[#faf7f0] p-6 open:border-clay/40">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-demeure text-lg font-light [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="shrink-0 text-clay transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm font-light leading-relaxed text-stone">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm font-light text-stone">
            Still unsure? <a href={BRAND.whatsappHref} target="_blank" rel="noreferrer" className="font-medium text-clay underline underline-offset-4">Ask us on WhatsApp</a> — a photo of your room is a perfect start.
          </p>
        </section>
      </div>

      {/* Sticky mobile actions */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-ink/10 bg-plaster/95 p-3 backdrop-blur lg:hidden">
        <a href="tel:+919330350328" className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-ink/25 bg-[#faf7f0] text-base font-medium">Call now</a>
        <a href={`${BRAND.whatsappHref}?text=${encodeURIComponent("Hello Interio Museum, I would like to book a consultation.")}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#1faa55] text-base font-medium text-white">WhatsApp</a>
      </div>
    </main>
  );
}
