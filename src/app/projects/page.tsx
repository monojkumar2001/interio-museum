
"use client";
import { useState } from "react";
import { PageShell, Cta } from "@/components/page-shell";
import { PROJECTS } from "@/config";
const cats=["All",...Array.from(new Set(PROJECTS.map(p=>p.category)))];
export default function Projects(){const [cat,setCat]=useState("All");const list=PROJECTS.filter(p=>cat==="All"||p.category===cat);
 return <PageShell eyebrow="Selected work" title="Projects." intro="Filter by space. Every project opens to its area, budget range and timeline.">
  <div className="mb-12 flex flex-wrap gap-3">{cats.map(c=><button key={c} onClick={()=>setCat(c)} className={`flex min-h-[44px] items-center border px-5 py-2 text-[11px] uppercase tracking-[0.25em] transition-colors ${cat===c?"border-clay bg-clay text-espresso":"border-ink/20 hover:border-clay"}`}>{c}</button>)}</div>
  <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">{list.map(p=><a key={p.slug} href={`/projects/${p.slug}`} className="group block">
   {/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.img} alt={`${p.name} — ${p.category} interior design in ${p.place} by Interio Museum`} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"/>
   <h2 className="mt-6 font-demeure text-3xl font-light">{p.name}</h2><p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-stone">{p.category} · {p.place} · {p.year} · {p.area}</p></a>)}</div><Cta/></PageShell>}
