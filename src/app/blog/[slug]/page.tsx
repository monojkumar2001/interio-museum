import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Cta } from "@/components/page-shell";
import { BRAND, POSTS } from "@/config";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.title} | Interio Museum Blog`.slice(0, 60),
    description: p.copy,
    path: `/blog/${p.slug}`,
    image: p.img,
    type: "article",
    keywords: [p.category.toLowerCase() + " interior design", "interior design ideas India"],
  });
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = POSTS.filter((x) => x.slug !== p.slug);
  const shareText = encodeURIComponent(`${p.title} — Interio Museum`);
  const initials = p.author.split(" ").map((w) => w[0]).join("");

  return (
    <main className="bg-plaster px-6 pb-[14vh] pt-36 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <a href="/blog" className="inline-flex min-h-[44px] items-center text-[11px] uppercase tracking-[0.3em] text-stone transition-colors hover:text-clay sm:tracking-[0.35em]">
          <span aria-hidden>←</span> Back to blog
        </a>

        {/* Header */}
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.3em] text-clay sm:tracking-[0.4em]">
            <span className="h-px w-10 bg-clay/50" /> {p.category} <span className="h-px w-10 bg-clay/50" />
          </p>
          <h1 className="mt-7 font-demeure text-[clamp(2.4rem,6vw,4.5rem)] font-light leading-[1.04]">{p.title}</h1>
          <p className="mx-auto mt-7 max-w-xl text-sm font-light leading-relaxed text-stone">{p.copy}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-y border-ink/12 py-5 text-[11px] uppercase tracking-[0.3em] text-stone">
            <span className="flex items-center gap-3 normal-case tracking-normal">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso font-demeure text-xs text-plaster">{initials}</span>
              <span className="text-left">
                <span className="block text-xs font-medium uppercase tracking-[0.2em] text-ink">{p.author}</span>
                <span className="block text-[10px] uppercase tracking-[0.25em]">{p.authorRole}</span>
              </span>
            </span>
            <span aria-hidden className="text-ink/25">·</span>
            <span>{p.date}</span>
            <span aria-hidden className="text-ink/25">·</span>
            <span>{p.readTime}</span>
          </div>
        </div>

        {/* Hero cover */}
        <figure className="mt-14">
          <div className="relative aspect-[16/9] overflow-hidden bg-plaster-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </figure>

        {/* Article */}
        <article className="mx-auto mt-16 max-w-2xl">
          {p.sections.map((s, i) => (
            <section key={s.heading} className={i > 0 ? "mt-14" : ""}>
              <h2 className="font-demeure text-3xl font-light leading-tight md:text-4xl">{s.heading}</h2>
              {s.paragraphs.map((para, j) => (
                <p key={para} className={`mt-6 font-light leading-[1.9] text-ink/80 ${i === 0 && j === 0 ? "font-demeure text-xl leading-[1.7] text-ink" : "text-base"}`}>
                  {para}
                </p>
              ))}
              {"list" in s && s.list ? (
                <ul className="mt-8 space-y-4 border-l border-clay/40 pl-6">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-4 text-sm font-light leading-relaxed text-ink/80">
                      <span aria-hidden className="mt-2 h-px w-5 shrink-0 bg-clay" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {i === 0 ? (
                <blockquote className="my-14 border-y border-ink/12 py-10 text-center">
                  <p className="font-demeure text-3xl font-light italic leading-snug text-espresso md:text-4xl">“{p.quote}”</p>
                </blockquote>
              ) : null}
              {i === 1 ? (
                <figure className="my-14 lg:-mx-24">
                  <div className="relative aspect-[16/10] overflow-hidden bg-plaster-deep">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.inlineImg} alt={p.inlineCaption} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <figcaption className="mt-4 text-center text-[11px] uppercase tracking-[0.25em] text-stone">{p.inlineCaption}</figcaption>
                </figure>
              ) : null}
            </section>
          ))}

          {/* Share */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-ink/12 pt-8">
            <p className="text-[11px] uppercase tracking-[0.35em] text-stone">Share this note</p>
            <div className="flex flex-wrap gap-3">
              <a href={`${BRAND.whatsappHref}?text=${shareText}`} target="_blank" rel="noreferrer" className="border border-ink/25 px-6 py-3 text-[11px] uppercase tracking-[0.3em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso">
                WhatsApp
              </a>
              <a href={`mailto:?subject=${shareText}`} className="border border-ink/25 px-6 py-3 text-[11px] uppercase tracking-[0.3em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso">
                Email
              </a>
              <a href="/blog" className="border border-ink/25 px-6 py-3 text-[11px] uppercase tracking-[0.3em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso">
                All articles
              </a>
            </div>
          </div>

          <div className="text-center">
            <Cta />
          </div>
        </article>

        {/* Related */}
        <div className="mt-24 border-t border-ink/12 pt-14">
          <p className="flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
            <span className="h-px w-10 bg-clay/50" /> Keep reading
          </p>
          <h2 className="mt-6 font-demeure text-4xl font-light">Related notes.</h2>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {related.map((r) => (
              <a key={r.slug} href={`/blog/${r.slug}`} className="group grid gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-center">
                <div className="relative aspect-[4/3] overflow-hidden bg-plaster-deep">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt={r.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-stone">
                    <span className="text-clay">{r.category}</span> · {r.date} · {r.readTime}
                  </p>
                  <h3 className="mt-3 font-demeure text-2xl font-light leading-tight transition-colors group-hover:text-clay md:text-3xl">{r.title}</h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-stone">{r.copy}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
