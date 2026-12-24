
import { PageShell } from "@/components/page-shell";
import { POSTS } from "@/config";
export const metadata={title:"Blog / Ideas — Interio Museum"};
export default function Blog(){return <PageShell eyebrow="Ideas" title="Notes on composed rooms.">
 <div className="grid gap-x-12 md:grid-cols-3">{POSTS.map(p=><a key={p.slug} href={`/blog/${p.slug}`} className="group border-t border-ink/12 py-9"><p className="text-[11px] uppercase tracking-[0.3em] text-clay">{p.date}</p><h2 className="mt-4 font-demeure text-3xl font-light group-hover:text-clay">{p.title}</h2><p className="mt-4 text-sm font-light leading-relaxed text-stone">{p.copy}</p></a>)}</div></PageShell>}
