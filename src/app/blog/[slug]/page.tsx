
import { notFound } from "next/navigation";
import { PageShell, Cta } from "@/components/page-shell";
import { POSTS } from "@/config";
export function generateStaticParams(){return POSTS.map(p=>({slug:p.slug}))}
export default async function Post({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=POSTS.find(x=>x.slug===slug);if(!p)notFound();
 return <PageShell eyebrow={`Ideas · ${p.date}`} title={p.title} intro={p.copy}><div className="max-w-2xl space-y-6">{p.body.map(b=><p key={b} className="font-demeure text-xl font-light leading-relaxed">{b}</p>)}</div><Cta/></PageShell>}
