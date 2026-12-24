import { pageMetadata } from "@/lib/seo";

import { notFound } from "next/navigation";
import { PageShell, Cta, body } from "@/components/page-shell";
import { PROJECTS } from "@/config";
export function generateStaticParams(){return PROJECTS.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const p=PROJECTS.find(x=>x.slug===slug); if(!p) return {};
  return pageMetadata({
    title: `${p.name} | ${p.category} Interior, Kolkata`,
    description: `${p.copy} ${p.area} · budget ${p.budget} · ${p.timeline}. Interior design by Interio Museum, Kolkata.`.slice(0,160),
    path: `/projects/${p.slug}`,
    image: p.img,
    keywords: [`${p.category.toLowerCase()} interior design Kolkata`, "home interior project India"],
  });
}
export default async function Project({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=PROJECTS.find(x=>x.slug===slug);if(!p)notFound();
 return <PageShell eyebrow={`${p.category} · ${p.place}`} title={p.name} intro={p.copy}>
  {/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.img} alt={`${p.name} — ${p.category} interior design in ${p.place} by Interio Museum`} className="aspect-[16/9] w-full object-cover"/>
  <div className="mt-12 grid gap-10 border-t border-ink/12 pt-10 sm:grid-cols-2 lg:grid-cols-4">
   {[["Area",p.area],["Budget range",p.budget],["Timeline",p.timeline],["Year",p.year]].map(([k,v])=><div key={k}><p className="text-[11px] uppercase tracking-[0.3em] text-clay">{k}</p><p className="mt-3 font-demeure text-2xl font-light">{v}</p></div>)}
  </div><p className={body}>Template project — replace photography, budget and timeline with the real commission before launch.</p><Cta/></PageShell>}
