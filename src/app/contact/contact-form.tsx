"use client";

import { useRef, useState } from "react";
import { BRAND } from "@/config";

const field =
  "min-h-[52px] w-full rounded-xl border border-ink/15 bg-white/70 px-4 py-3 text-base font-light text-ink placeholder:text-stone/80 outline-none transition focus:border-clay focus:ring-4 focus:ring-clay/15 aria-[invalid=true]:border-red-700";
const label = "mb-2 block text-sm font-medium text-ink";
const hint = "mt-1.5 text-xs font-light text-stone";
const errorText = "mt-1.5 text-sm text-red-800";

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function buildMessage() {
    const data = new FormData(formRef.current!);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const lines = [
      "Hello Interio Museum, I would like to book a consultation.",
      "",
      `Name: ${get("name")}`,
      `Phone / WhatsApp: ${get("phone")}`,
      get("email") ? `Email: ${get("email")}` : "",
      `Project type: ${get("projectType")}`,
      `Budget: ${get("budget")}`,
      get("message") ? `\nAbout my space:\n${get("message")}` : "",
    ].filter(Boolean);
    return { data, get, text: lines.join("\n") };
  }

  function validate() {
    const { get } = buildMessage();
    const next: Errors = {};
    if (get("name").length < 2) next.name = "Please tell us your name.";
    if (get("phone").replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid phone / WhatsApp number (at least 10 digits).";
    if (get("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email")))
      next.email = "This email looks incomplete — please check it, or leave it blank.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return false;
    }
    return true;
  }

  function sendWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const { text } = buildMessage();
    window.open(`${BRAND.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent("whatsapp");
  }

  function sendEmail() {
    if (!validate()) return;
    const { get, text } = buildMessage();
    const subject = `Consultation enquiry — ${get("projectType")} (${get("name")})`;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    setSent("email");
  }

  return (
    <form ref={formRef} onSubmit={sendWhatsApp} noValidate className="rounded-3xl border border-ink/10 bg-[#faf7f0] p-5 shadow-[0_24px_60px_-32px_rgba(26,22,17,0.35)] sm:p-8">
      <h2 className="font-demeure text-3xl font-light">Book a free consultation</h2>
      <p className="mt-2 text-sm font-light leading-relaxed text-stone">
        Fill this in — it takes a minute. We&apos;ll open WhatsApp with your message ready to send.
        No spam, no obligation.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name <span className="text-clay">*</span></label>
          <input id="name" name="name" autoComplete="name" placeholder="e.g. Priya Sharma" aria-invalid={!!errors.name} className={field} />
          {errors.name ? <p className={errorText}>{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone / WhatsApp <span className="text-clay">*</span></label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 …" aria-invalid={!!errors.phone} className={field} />
          {errors.phone ? <p className={errorText}>{errors.phone}</p> : <p className={hint}>We reply on this number.</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={label}>Email <span className="font-light text-stone">(optional)</span></label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} className={field} />
          {errors.email ? <p className={errorText}>{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="projectType" className={label}>Project type</label>
          <select id="projectType" name="projectType" className={field} defaultValue="Full Home">
            {["Living Room", "Bedroom", "Kitchen", "Full Home", "Office", "Not sure yet"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className={label}>Budget range (₹)</label>
          <select id="budget" name="budget" className={field} defaultValue="₹10–25 lakh">
            {["Under ₹5 lakh", "₹5–10 lakh", "₹10–25 lakh", "₹25–50 lakh", "₹50 lakh+", "Not sure yet"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>Tell us about your space <span className="font-light text-stone">(optional)</span></label>
          <textarea id="message" name="message" rows={4} placeholder="e.g. 3BHK in Khardah, about 1,200 sq ft. We want a calm living room and a new kitchen…" className={`${field} min-h-[112px] resize-y`} />
        </div>
      </div>

      <div aria-live="polite">
        {sent ? (
          <p className="mt-5 rounded-xl bg-clay/10 px-4 py-3 text-sm text-ink">
            {sent === "whatsapp"
              ? "WhatsApp should have opened with your message ready — just press send there. Thank you!"
              : "Your email app should have opened with the enquiry ready — just press send there. Thank you!"}
          </p>
        ) : null}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="inline-flex min-h-[56px] flex-1 items-center justify-center gap-2.5 rounded-full bg-[#1faa55] px-6 text-base font-medium text-white transition hover:bg-[#178a44] focus:outline-none focus:ring-4 focus:ring-[#1faa55]/30">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>
          Send on WhatsApp
        </button>
        <button type="button" onClick={sendEmail} className="inline-flex min-h-[56px] flex-1 items-center justify-center gap-2 rounded-full border border-ink/25 px-6 text-base font-medium transition hover:border-clay hover:bg-clay hover:text-white focus:outline-none focus:ring-4 focus:ring-clay/25">
          Send by email
        </button>
      </div>
      <p className="mt-4 text-center text-xs font-light text-stone">Prefer to talk first? Call or WhatsApp {BRAND.whatsapp}.</p>
    </form>
  );
}
