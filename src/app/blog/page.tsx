import { pageMetadata } from "@/lib/seo";
import { PageShell, Cta } from "@/components/page-shell";
import { POSTS } from "@/config";

export const metadata = pageMetadata({
  title: "Interior Design Blog & Ideas | Interio Museum Kolkata",
  description:
    "Interior design ideas from Interio Museum, Kolkata — proportion, materials, lighting and composed rooms. Practical notes for Indian homes, updated regularly.",
  path: "/blog",
});

function Meta({ category, date, readTime, light = false }: { category: string; date: string; readTime: string; light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.3em] ${light ? "text-plaster/80" : "text-stone"}`}>
      <span className="text-clay">{category}</span>
      <span aria-hidden className={light ? "text-plaster/40" : "text-ink/25"}>·</span>
      <span>{date}</span>
      <span aria-hidden className={light ? "text-plaster/40" : "text-ink/25"}>·</span>
      <span>{readTime}</span>
    </p>
  );
}

export default function Blog() {
  const [featured, ...rest] = POSTS;
  return (
    <PageShell eyebrow="Ideas" title="Notes on composed rooms." intro="Proportion, materials and light — short notes from the studio on how a bare shell becomes a home.">
      <a href={`/blog/${featured.slug}`} className="group grid overflow-hidden bg-espresso text-plaster md:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[420px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={featured.img} alt={featured.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          <span className="absolute left-5 top-5 bg-clay px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-espresso">Featured</span>
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <Meta category={featured.category} date={featured.date} readTime={featured.readTime} light />
          <h2 className="mt-5 font-demeure text-4xl font-light leading-[1.08] transition-colors group-hover:text-clay-soft md:text-5xl">{featured.title}</h2>
          <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-plaster/70">{featured.copy}</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.35em] text-plaster/60">
            By {featured.author} <span aria-hidden className="ml-3 inline-block transition-transform group-hover:translate-x-1">→</span>
          </p>
        </div>
      </a>

      <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <a key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden bg-plaster-deep">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-clay transition-transform duration-500 group-hover:scale-x-100" />
            </div>
            <div className="mt-6">
              <Meta category={p.category} date={p.date} readTime={p.readTime} />
              <h2 className="mt-4 font-demeure text-3xl font-light leading-tight transition-colors group-hover:text-clay">{p.title}</h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-stone">{p.copy}</p>
              <p className="mt-5 text-[11px] uppercase tracking-[0.35em] text-ink/60">
                Read article <span aria-hidden className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </div>
          </a>
        ))}
      </div>

      <Cta />
    </PageShell>
  );
}
