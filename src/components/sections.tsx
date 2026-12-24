"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Frame } from "./frame";
import { BRAND, NAV, MANIFESTO, APPROACH, WORK, MATERIALS, STATS, CLOSE, SOCIALS, FOOTER_LINKS } from "@/config";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ── Nav ─────────────────────────────────────────────────────────── */
export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  const bar = isHome && !open
    ? "fixed inset-x-0 top-0 z-50"
    : isHome
      ? "fixed inset-x-0 top-0 z-50 bg-espresso/95 backdrop-blur-md"
      : "fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-plaster/95 backdrop-blur-md";
  return (
    <header className={bar}>
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 py-3 md:px-10 lg:py-4" aria-label="Main">
        <a href="/" className={`relative z-10 flex min-h-[44px] shrink-0 items-center font-demeure text-lg md:text-xl ${isHome ? "text-plaster" : "text-espresso"}`} aria-label="Interio Museum — home">
          Interio Museum
        </a>
        <div className={`hidden items-center gap-7 lg:flex xl:gap-9 ${isHome && !open ? "mix-blend-difference" : ""}`}>
          {NAV.map(([label, id]) => (
            <a key={id} href={id} className={`flex min-h-[44px] items-center text-[11px] uppercase tracking-[0.25em] transition-colors xl:tracking-[0.3em] ${isHome ? "text-plaster/80 hover:text-plaster" : "text-espresso/70 hover:text-espresso"}`}>
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-5">
          <a href="/contact" className={`hidden min-h-[44px] items-center text-[11px] uppercase tracking-[0.25em] md:inline-flex xl:tracking-[0.3em] ${isHome ? "text-plaster" : "text-espresso"}`}>Book a consultation</a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-11 w-11 items-center justify-center lg:hidden ${isHome ? "text-plaster" : "text-espresso"}`}
          >
            <span className="relative block h-3.5 w-6" aria-hidden>
              <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-px w-full bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[14px] h-px w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>
      {open ? (
        <div id="mobile-menu" className={`max-h-[calc(100dvh-68px)] overflow-y-auto px-6 pb-8 pt-2 md:px-10 lg:hidden ${isHome ? "text-plaster" : "text-espresso"}`}>
          <ul className={`divide-y ${isHome ? "divide-plaster/12" : "divide-ink/10"}`}>
            {NAV.map(([label, id]) => (
              <li key={id}>
                <a href={id} onClick={() => setOpen(false)} className="flex min-h-[52px] items-center justify-between font-demeure text-2xl font-light">
                  {label} <span aria-hidden className="text-base text-clay">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="/contact" onClick={() => setOpen(false)} className="mt-7 flex min-h-[52px] items-center justify-center border border-clay bg-clay px-6 text-[11px] uppercase tracking-[0.3em] text-espresso">
            Book a consultation
          </a>
        </div>
      ) : null}
    </header>
  );
}

/* ── Manifesto — words fill from stone to ink as they pass centre ── */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(bodyRef.current, { type: "words" });
      gsap.set(split.words, { color: "rgba(138,129,117,0.35)" });
      gsap.to(split.words, {
        color: "#1a1611",
        stagger: 0.4,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 72%", end: "bottom 62%", scrub: true },
      });
      gsap.from("[data-mani-eyebrow]", {
        opacity: 0, y: 20, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-plaster px-6 py-[22vh] md:px-10">
      <div className="mx-auto max-w-4xl">
        <p data-mani-eyebrow className="mb-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
          <span className="h-px w-10 bg-clay/50" /> {MANIFESTO.eyebrow}
        </p>
        <p ref={bodyRef} className="font-demeure text-[clamp(1.7rem,3.6vw,3rem)] font-light leading-[1.28]">
          {MANIFESTO.body}
        </p>
      </div>
    </section>
  );
}

/* ── Approach — a sticky title beside four numbered movements ─────── */
export function Approach() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        gsap.from(step, {
          opacity: 0, y: 40, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: step, start: "top 82%" },
        });
        const rule = step.querySelector<HTMLElement>("[data-step-rule]");
        if (rule) {
          gsap.fromTo(rule, { scaleX: 0 }, {
            scaleX: 1, duration: 1.1, ease: "power2.inOut",
            scrollTrigger: { trigger: step, start: "top 82%" },
          });
        }
      });
      const t = gsap.utils.toArray<HTMLElement>("[data-approach-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 0.9, stagger: 0.08, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="approach" className="bg-plaster-deep px-6 py-[16vh] md:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-[0.85fr_1.15fr]">
        <div className="md:sticky md:top-[28vh] md:self-start">
          <p className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
            <span className="h-px w-10 bg-clay/50" /> {APPROACH.eyebrow}
          </p>
          <h2 data-approach-title className="font-demeure text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04]">
            {APPROACH.title.map((l, i) => (
              <span key={i} className="block overflow-hidden">
                <span data-line className="inline-block">{l}</span>
              </span>
            ))}
          </h2>
        </div>
        <div className="flex flex-col">
          {APPROACH.steps.map((s) => (
            <div key={s.n} data-step className="border-t border-ink/12 py-9">
              <div className="flex items-baseline gap-6">
                <span className="font-demeure text-sm font-light text-clay">{s.n}</span>
                <div className="flex-1">
                  <h3 className="font-demeure text-2xl font-light md:text-3xl">{s.name}</h3>
                  <span data-step-rule className="mt-4 block h-px w-full origin-left bg-ink/15" />
                  <p className="mt-5 max-w-lg text-sm font-light leading-relaxed text-stone">{s.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Work — animated media: clip reveal + a curtain wipe + constant
      in-frame parallax so the photographs never sit still ──────────── */
function WorkMedia({
  src,
  label,
  aspect,
  parallax = 12,
}: {
  src?: string;
  label?: string;
  aspect: string;
  parallax?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const img = wrap.querySelector<HTMLElement>("[data-pimg]")!;
    const curtain = wrap.querySelector<HTMLElement>("[data-curtain]")!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // the reveal: a clay curtain wipes up off the frame
      const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 86%" } });
      tl.fromTo(wrap, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut" })
        .fromTo(curtain, { yPercent: 0 }, { yPercent: -101, duration: 1.1, ease: "power3.inOut" }, 0)
        .fromTo(img, { scale: 1.28 }, { scale: 1.12, duration: 1.4, ease: "power3.out" }, 0.15);
      // constant life: the photo drifts vertically within its frame as
      // the card travels through the viewport
      if (!reduced) {
        gsap.fromTo(
          img,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    }, wrap);
    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${aspect}`}>
      {/* over-tall inner so it can parallax without exposing an edge */}
      <div data-pimg className="absolute -top-[12%] left-0 h-[124%] w-full will-change-transform">
        <Frame
          src={src}
          label={label}
          className="h-full w-full"
          imgClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
      </div>
      {/* the wipe curtain */}
      <div data-curtain aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-clay" />
      {/* hover tint */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/15" />
    </div>
  );
}

export function Work() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.utils.toArray<HTMLElement>("[data-work-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 0.9, stagger: 0.08, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });
      // captions rise as each grid card settles
      gsap.utils.toArray<HTMLElement>("[data-work-cap]").forEach((cap) => {
        gsap.from(cap, {
          opacity: 0, y: 18, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: cap, start: "top 92%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="work" className="bg-plaster px-6 py-[16vh] md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
              <span className="h-px w-10 bg-clay/50" /> {WORK.eyebrow}
            </p>
            <h2 data-work-title className="font-demeure text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04]">
              {WORK.title.map((l, i) => (
                <span key={i} className="block overflow-hidden">
                  <span data-line className="inline-block">{l}</span>
                </span>
              ))}
            </h2>
          </div>
        </div>

        {/* lead project */}
        <div className="group relative mb-6">
          <WorkMedia src={WORK.lead.img} label={WORK.lead.name} aspect="aspect-[16/9] w-full" parallax={9} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/3 bg-gradient-to-t from-espresso/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-4 p-7 md:p-9">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-clay-soft">{WORK.lead.tag}</p>
              <h3 className="mt-2 font-demeure text-3xl font-light text-plaster md:text-4xl">{WORK.lead.name}</h3>
            </div>
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-plaster/70">
              {WORK.lead.place} · {WORK.lead.year} · {WORK.lead.area}
              <span className="inline-block translate-x-0 text-clay-soft transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span>
            </p>
          </div>
        </div>

        {/* grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {WORK.grid.map((p) => (
            <div key={p.name} className="group">
              <WorkMedia src={p.img} label={p.name} aspect="aspect-[4/5] w-full" parallax={14} />
              <div data-work-cap className="mt-4 flex items-baseline justify-between">
                <h3 className="font-demeure text-xl font-light">
                  {p.name}
                  <span className="ml-2 inline-block text-clay opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden>→</span>
                </h3>
                <span className="text-[10px] uppercase tracking-[0.25em] text-stone">{p.year}</span>
              </div>
              <p data-work-cap className="mt-1 text-[11px] uppercase tracking-[0.25em] text-stone">{p.place} · {p.area}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Materials — a pinned horizontal palette you walk through ─────── */
export function Materials() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const track = trackRef.current!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      const scrollLen = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -scrollLen(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${scrollLen()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="materials" className="relative overflow-hidden bg-espresso text-plaster">
      <div ref={trackRef} className="flex h-screen items-center gap-6 px-6 will-change-transform md:gap-8 md:px-10">
        {/* intro panel */}
        <div className="flex h-full w-[86vw] shrink-0 flex-col justify-center md:w-[38vw]">
          <p className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay-soft">
            <span className="h-px w-10 bg-clay/50" /> {MATERIALS.eyebrow}
          </p>
          <h2 className="font-demeure text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.04]">
            {MATERIALS.title.map((l, i) => (
              <span key={i} className="block">{l}</span>
            ))}
          </h2>
          <p className="mt-7 max-w-xs text-sm font-light leading-relaxed text-plaster/60">
            Six surfaces, chosen to age well and read warm at every hour. Scroll to walk the palette.
          </p>
        </div>
        {/* material panels */}
        {MATERIALS.items.map((m, i) => (
          <figure key={m.name} className="relative h-[68vh] w-[74vw] shrink-0 overflow-hidden md:w-[30vw]">
            <Frame src={m.img} label={m.name} tone={m.tone} className="h-full w-full" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-espresso/85 to-transparent p-6">
              <div>
                <h3 className="font-demeure text-2xl font-light text-plaster">{m.name}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-plaster/60">{m.note}</p>
              </div>
              <span className="font-demeure text-sm font-light text-clay-soft">0{i + 1}</span>
            </figcaption>
          </figure>
        ))}
        <div className="w-6 shrink-0 md:w-10" aria-hidden />
      </div>
    </section>
  );
}

/* ── Stats — numerals count up as they enter ─────────────────────── */
export function Stats() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-stat-value]").forEach((el) => {
        const end = Number(el.dataset.statValue || "0");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.8, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.firstChild!.textContent = String(Math.round(obj.v)); },
        });
      });
      gsap.from("[data-stat]", {
        opacity: 0, y: 30, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="studio" className="bg-plaster px-6 py-[16vh] md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-14 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
          <span className="h-px w-10 bg-clay/50" /> {STATS.eyebrow}
        </p>
        <div className="grid gap-y-14 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.items.map((s) => (
            <div key={s.label} data-stat className="flex flex-col">
              <span className="font-demeure text-[clamp(3rem,7vw,5.5rem)] font-light leading-none">
                <span data-stat-value={s.value}>0</span>
                <span className="text-clay">{s.suffix}</span>
              </span>
              <span className="mt-4 max-w-[12rem] text-[11px] uppercase tracking-[0.3em] text-stone">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Close — a finished room parallaxes behind the invitation ─────── */
export function Close() {
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // parallax: the (over-tall) image drifts up + eases out its zoom as
      // the section scrolls through — a slow, cinematic settle
      if (!reduced) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -12, scale: 1.18 },
          {
            yPercent: 12, scale: 1.06, ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
      const t = gsap.utils.toArray<HTMLElement>("[data-close-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 1, stagger: 0.1, ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 68%" },
      });
      gsap.from("[data-close-fade]", {
        opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 62%" },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative flex h-screen items-center justify-center overflow-hidden bg-espresso text-plaster">
      {/* parallax still — over-tall so it can drift without exposing an edge */}
      <div ref={imgRef} className="absolute inset-x-0 -top-[15%] h-[130%] will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={CLOSE.img} alt="" aria-hidden className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/55 to-espresso/70" />
      <div className="relative z-10 px-6 text-center">
        <p data-close-fade className="mb-8 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.45em] text-clay-soft">
          <span className="h-px w-10 bg-clay/50" /> {CLOSE.eyebrow} <span className="h-px w-10 bg-clay/50" />
        </p>
        <h2 data-close-title className="font-demeure text-[clamp(2.6rem,8vw,6.5rem)] font-light leading-[1.02]">
          {CLOSE.title.map((l, i) => (
            <span key={i} className="block overflow-hidden">
              <span data-line className="inline-block">{l}</span>
            </span>
          ))}
        </h2>
        <p data-close-fade className="mx-auto mt-7 max-w-md text-sm font-light leading-relaxed text-plaster/70">
          {CLOSE.copy}
        </p>
        <a
          data-close-fade
          href={`mailto:${CLOSE.contact}`}
          className="mt-10 inline-flex items-center gap-3 border border-plaster/25 px-9 py-4 text-[11px] uppercase tracking-[0.35em] text-plaster transition-colors hover:border-clay hover:bg-clay hover:text-espresso"
        >
          {CLOSE.cta}
          <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}

/* ── Footer — espresso close: brand, every page, socials ─────────── */
const SOCIAL_PATHS: Record<string, string> = {
  instagram: "M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.25-2.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z",
  youtube: "M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.27 3.6L9.6 15.6Z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  discord: "M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.445.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.618-1.25.077.077 0 0 0-.078-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.028C.533 9.786-.009 14.58.1 19.301a.082.082 0 0 0 .031.058 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.463-.633.874-1.3 1.226-1.994a.076.076 0 0 0-.042-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.099.246.198.373.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.366 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.332-3.024.077.077 0 0 0 .031-.055c.5-5.177-.838-9.674-3.549-13.661a.061.061 0 0 0-.031-.029ZM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.095 2.157 2.419 0 1.333-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.095 2.157 2.419 0 1.333-.946 2.419-2.157 2.419Z",
  facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.96 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  pinterest: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.292 9.426 7.863 10.931-.108-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.739.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.233 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z",
};
export function Footer() {
  return (
    <footer className="bg-espresso px-6 pb-10 pt-20 text-plaster md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 border-b border-plaster/12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-14">
          <div>
            <a href="/" className="font-demeure text-3xl font-light">{BRAND.mark}</a>
            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-plaster/60">
              An empty room is only a promise. {BRAND.discipline} — rooms composed in light, oak and stone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} aria-label={s.name} title={s.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-plaster/20 text-plaster/75 transition-colors hover:border-clay hover:bg-clay hover:text-espresso">
                  {s.icon === "threads" ? (
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden>
                      <path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1" />
                      <circle cx="12" cy="12" r="3.4" />
                      <path d="M15.4 12v1.6a2.7 2.7 0 0 0 5.1 1.2" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden><path d={SOCIAL_PATHS[s.icon]} /></svg>
                  )}
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Pages">
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-clay-soft">Explore</p>
            <ul className="grid grid-cols-2 gap-x-8">
              {FOOTER_LINKS.map(([label, href]) => (
                <li key={href}><a href={href} className="flex min-h-[44px] items-center text-sm font-light text-plaster/70 transition-colors hover:text-plaster">{label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-clay-soft">Studio</p>
            <p className="text-sm font-light leading-relaxed text-plaster/70">
              <a href={`mailto:${BRAND.email}`} className="break-all py-1 hover:text-plaster">{BRAND.email}</a><br /><a href={BRAND.whatsappHref} target="_blank" rel="noreferrer" className="inline-block py-1 hover:text-plaster">WhatsApp: {BRAND.whatsapp}</a><br />{BRAND.address}
            </p>
            <a href="/contact" className="mt-8 inline-flex items-center gap-3 border border-plaster/25 px-7 py-3.5 text-[11px] uppercase tracking-[0.35em] transition-colors hover:border-clay hover:bg-clay hover:text-espresso">
              Book a consultation <span aria-hidden>→</span>
            </a>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-center text-[10px] uppercase leading-relaxed tracking-[0.2em] text-plaster/40 md:flex-row md:text-left md:tracking-[0.25em]">
          <p>{BRAND.footerNote}</p>
          <p>{BRAND.discipline} · {BRAND.city}</p>
        </div>
      </div>
    </footer>
  );
}
