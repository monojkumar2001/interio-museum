import { pageMetadata } from "@/lib/seo";
import { PageShell, Cta, h2, body } from "@/components/page-shell";
import { SERVICES } from "@/config";

export const metadata = pageMetadata({
  title: "Interior Design Services in Kolkata | Interio Museum",
  description:
    "Living room, bedroom, kitchen, full home and office interior design in Kolkata by Interio Museum. See services, design points and book a free consultation.",
  path: "/services",
});

export default function Services() {
  return (
    <PageShell
      eyebrow="Services"
      title="Rooms we compose."
      intro="Living room, bedroom, kitchen, full home and office — one discipline across every space."
    >
      <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:gap-x-12">
        {SERVICES.map((s, i) => (
          <article
            key={s.name}
            className={`group ${i === SERVICES.length - 1 ? "sm:col-span-2" : ""}`}
          >
            <div
              className={`relative overflow-hidden bg-plaster-deep ${
                i === SERVICES.length - 1 ? "aspect-[16/10] sm:aspect-[21/9]" : "aspect-[16/10]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.img}
                alt={`${s.name} interior by Interio Museum`}
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 bg-espresso/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.3em] text-plaster backdrop-blur-sm">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="border-b border-ink/12 pb-9 pt-7">
              <h2 className={h2}>{s.name}</h2>
              <p className={body}>{s.copy}</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.25em] text-clay">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span aria-hidden className="h-px w-4 bg-clay/60" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <Cta />
    </PageShell>
  );
}
