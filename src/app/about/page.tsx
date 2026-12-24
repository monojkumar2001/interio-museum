import { pageMetadata } from "@/lib/seo";
import { PageShell, Cta, card, h2, body } from "@/components/page-shell";
import { STATS, BRAND, TEAM } from "@/config";

export const metadata = pageMetadata({
  title: "About Interio Museum | Interior Studio in Kolkata",
  description:
    "Meet Interio Museum, a home interior design studio in Khardah, Kolkata. Proportion, light and materials chosen well — see our team, story and studio numbers.",
  path: "/about",
});

export default function About() {
  return (
    <PageShell
      eyebrow="The studio"
      title="A home, composed."
      intro={`${BRAND.name} is a fictional interior-architecture studio template. We design the emptiness first, then everything the emptiness deserves.`}
    >
      <div className="grid gap-12 md:grid-cols-2">
        <div className={card}>
          <h2 className={h2}>Who we are</h2>
          <p className={body}>
            Designers, architects and makers working between {BRAND.city} — proportion, light and a
            few things chosen well. Replace this with your real studio story.
          </p>
        </div>
        <div className={card}>
          <h2 className={h2}>Experience</h2>
          <p className={body}>
            Residences, kitchens and workplaces composed from empty shell to evening light — with a
            clear budget range and timeline agreed before work begins.
          </p>
        </div>
      </div>

      {/* TEAM */}
      <section aria-label="Our team" className="mt-24">
        <p className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
          <span className="h-px w-10 bg-clay/50" /> {TEAM.eyebrow}
        </p>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-demeure text-[clamp(2rem,4.5vw,3.4rem)] font-light leading-[1.05]">
            {TEAM.title}
          </h2>
          <p className="max-w-md text-sm font-light leading-relaxed text-stone">{TEAM.intro}</p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.members.map((m) => (
            <article key={m.name} className="group">
              <div
                className="relative aspect-[4/5] overflow-hidden"
                style={{ backgroundColor: m.tone }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.img}
                  alt={`${m.name}, ${m.role} at Interio Museum Kolkata`}
                  className="h-full w-full object-cover opacity-90 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/0 to-espresso/0 transition duration-500 group-hover:from-espresso/85" />
                <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-plaster/50 font-demeure text-sm tracking-[0.15em] text-plaster backdrop-blur-sm transition duration-500 group-hover:border-clay group-hover:bg-clay group-hover:text-espresso">
                  {m.initials}
                </span>
                <span className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.35em] text-plaster/85">
                  {m.years} experience
                </span>
              </div>
              <div className="border-t border-ink/12 pt-6 transition-colors duration-500 group-hover:border-clay/60">
                <h3 className="font-demeure text-2xl font-light leading-tight">{m.name}</h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-clay">{m.role}</p>
                <p className="mt-4 text-sm font-light leading-relaxed text-stone">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-20 grid gap-y-12 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.items.map((s) => (
          <div key={s.label}>
            <span className="font-demeure text-5xl font-light">
              {s.value}
              <span className="text-clay">{s.suffix}</span>
            </span>
            <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-stone">{s.label}</p>
          </div>
        ))}
      </div>
      <Cta />
    </PageShell>
  );
}
