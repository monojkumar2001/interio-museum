# Interio Museum

A premium home-interior studio website template built with Next.js — a scroll-driven hero film, plaster/espresso editorial layout, and a full set of business pages. Brand, team, projects and reviews ship as clearly-labelled sample content; replace them with real content before launch.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero film, manifesto, approach, selected work, materials, stats |
| `/about` | About / Studio — story, experience, team section |
| `/services` | Services — living room, bedroom, kitchen, full home, office |
| `/projects` | Projects / Portfolio — filterable gallery |
| `/projects/[slug]` | Project details — area, budget range, timeline |
| `/process` | Process — consultation to handover |
| `/pricing` | Pricing / Packages |
| `/contact` | Contact / Book a consultation — form, WhatsApp, address, map |
| `/faq` | FAQ — cost, time, warranty |
| `/testimonials` | Testimonials / Reviews (sample) |
| `/blog` | Blog / Ideas — featured post + article cards |
| `/blog/[slug]` | Single article — cover image, share, related posts |
| `/privacy` | Privacy Policy |
| `/terms` | Terms |

## Image Sizes

Use these sizes when replacing the sample images. Keep the same aspect ratio if you export at a different scale, and prefer JPG/WebP (PNG only for the logo). Put files in `public/assets/img/` and reference them as `/assets/img/your-file.jpg`.

| Image | Size (px) | Aspect | Notes |
| --- | --- | --- | --- |
| Blog cover | **1600 × 900** | 16:9 | Featured card, article hero and related posts crop from this |
| Blog inline image | **1600 × 900** or **1600 × 1000** | 16:9 / 16:10 | Shown wide inside the article |
| Team portrait | **800 × 1000** | 4:5 | Portrait crop on the About page team grid |
| Project image | **1600 × 1000** | 16:10 | Portfolio cards crop to 4:3, detail hero to 16:9 — keep the subject centred |
| Hero poster | **1600 × 900** | 16:9 | Poster frame shown before the hero video plays (`poster.jpg`) |
| Materials / work stills | **768 × 1024** | 3:4 | Portrait stills in the materials strip (`work-*.png`) |
| Logo | **600 × 288** (or larger, transparent PNG) | ~2:1 | Current file is 150 × 72; export at 4× for crisp retina display |

Tips:

- Keep each image under ~300 KB after compression so pages stay fast.
- Name files in lowercase with hyphens, e.g. `blog-kitchen-light.jpg`.
- After adding an image, point the matching `img` / `inlineImg` field in `src/config.ts` at the new path.

## Editing Content

Almost everything editable lives in **`src/config.ts`**:

- `BRAND` — studio name, email, address, WhatsApp number/link, city
- `NAV` / `FOOTER_LINKS` — header and footer page links
- `SOCIALS` — social profile URLs (replace the `#` placeholders)
- `HERO`, `MANIFESTO`, `APPROACH`, `WORK`, `MATERIALS`, `STATS`, `CLOSE` — home page sections
- `PROJECTS` — portfolio entries (name, category, area, budget, timeline, image)
- `TEAM` — team members (name, role, years, bio, portrait image)
- `POSTS` — blog articles (title, category, date, read time, author, cover/inline images, sections)

Page layouts live in `src/app/<route>/page.tsx`; shared header/footer and home sections are in `src/components/`.

## Run Locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # production build check
npm run start    # serve the production build
npm run lint
```

## Before Launch

- Replace the fictional brand details, sample team, projects, pricing and reviews with real content.
- Add real social profile URLs in `SOCIALS`.
- Confirm the contact address, WhatsApp number and email in `BRAND` are the ones you want public.
