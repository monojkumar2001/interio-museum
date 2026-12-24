
export const BRAND = {
  name: "Interio Museum",
  /** small-caps wordmark in the nav / preloader */
  mark: "Interio Museum",
  discipline: "Interior Architecture",
  email: "interiomuseum05@gmail.com",
  address: "Deep Apartment, 12/9, Iswar Choudhury Rd, Nr- Kharda Station (platform no 4 side), Opp – Muthut Finance Building.",
  whatsapp: "+91 9330350328",
  whatsappHref: "https://wa.me/919330350328",
  city: "Khardah · Kolkata",
  footerNote: "© 2026 Interio Museum (fictional) · a scroll-scrub interior template",
};

export const NAV = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Process", "/process"],
  ["Pricing", "/pricing"],
  ["Contact", "/contact"],
] as [string, string][];

/**
 * THE HERO FILM — the empty shell fills as you scroll.
 * `stages` label the four movements of the build; the stage word swaps
 * on the HUD as the room composes itself. `beats` mask through over the
 * film at fixed points of the scroll (each `at:[in,out]` is 0–1 progress).
 */
export const HERO = {
  eyebrow: "Interio Museum · Interior Architecture",
  /** the opening headline — the italic word is accented */
  title: ["An empty room", "is only a", "promise."],
  italic: "promise",
  sub: "Scroll, and watch a bare shell become a home — light, then structure, then the quiet life of things chosen well.",
  cue: "Compose the room",
  /** HUD label that ticks across the four movements of the build */
  stages: ["STRUCTURE", "SURFACES", "FURNITURE", "LIFE"],
  beats: [
    { at: [0.08, 0.28], lines: ["First, the light —", "and the proportion", "to hold it."] },
    { at: [0.34, 0.54], lines: ["Then the bones:", "oak, stone, the", "grain of shadow."] },
    { at: [0.6, 0.78], lines: ["At last, the life —", "the sofa, the books,", "the evening."] },
  ],
  reveal: "A home, composed.",
  revealSub: "Penthouse — 3,400 sq ft · composed in a single take",
};

/** THE MANIFESTO — fills word by word as it scrolls through centre. */
export const MANIFESTO = {
  eyebrow: "The idea",
  body: "A room is not a container. It is a mood you can walk into — proportion, light, and the quiet confidence of a few things chosen well. We design the emptiness first, then everything the emptiness deserves.",
};

/** THE APPROACH — four movements, revealed as numbered acts. */
export const APPROACH = {
  eyebrow: "The method",
  title: ["We compose", "in four", "movements."],
  steps: [
    { n: "01", name: "Listen", copy: "Before a single line, we learn how you live — the light you wake to, the friends you host, the way you want a room to make you feel." },
    { n: "02", name: "Draw", copy: "Plans, proportion, flow. We resolve the architecture — walls, ceilings, thresholds — so the space is right before it is beautiful." },
    { n: "03", name: "Material", copy: "Oak, stone, plaster, brass. We choose a palette you can touch, and detail every joint so the surfaces age into the room." },
    { n: "04", name: "Light", copy: "Layered, warm, dimmable to the hour. Light is the last material we lay — the one that turns a finished room into a lived-in one." },
  ],
};

/**
 * THE WORK — a lead project plus a grid. Each `img` is a /img/… path;
 * empty renders a labelled placeholder. Ships seeded with stills from
 * the hero film — swap in your own photography.
 */
export const WORK = {
  eyebrow: "Selected work",
  title: ["Rooms we've", "brought to life."],
  lead: {
    img: "/assets/img/project-1.jpg",
    name: "Skyline Penthouse",
    place: "Kolkata, IN",
    year: "2026",
    area: "3,400 sq ft",
    tag: "Full interior architecture",
  },
  grid: [
    { img: "/assets/img/project-2.jpg", name: "The Reading Salon", place: "Kolkata, IN", year: "2025", area: "1,900 sq ft" },
    { img: "/assets/img/project-3.jpg", name: "Garden Apartment", place: "New Town, Kolkata", year: "2025", area: "2,250 sq ft" },
    { img: "/assets/img/project-4.jpg", name: "Dusk Residence", place: "Salt Lake, Kolkata", year: "2024", area: "2,800 sq ft" },
  ],
};

/**
 * THE MATERIALS — the palette. `img` optional (empty = tonal swatch).
 * Pinned horizontal strip; walk the palette as you scroll.
 */
export const MATERIALS = {
  eyebrow: "The palette",
  title: ["A house you", "can touch."],
  items: [
    { name: "European Oak", note: "Rift-sawn · oiled", img: "/assets/img/work-1.png", tone: "#a67c4f" },
    { name: "Calacatta Marble", note: "Book-matched", img: "/assets/img/work-2.png", tone: "#e7e2d8" },
    { name: "Travertine", note: "Roman · honed", img: "/assets/img/work-3.png", tone: "#cdbfa6" },
    { name: "Brushed Brass", note: "Unlacquered", img: "/assets/img/work-4.png", tone: "#b08d57" },
    { name: "Belgian Linen", note: "Natural weave", img: "/assets/img/work-5.png", tone: "#c9c0ae" },
    { name: "Smoked Glass", note: "Bronze tint", img: "/assets/img/work-6.png", tone: "#5b5147" },
  ],
};

/** THE NUMBERS — count up as they enter. */
export const STATS = {
  eyebrow: "The studio",
  items: [
    { value: 24, suffix: "", label: "Residences composed" },
    { value: 12, suffix: "", label: "Years in practice" },
    { value: 41, suffix: "k sq ft", label: "Space brought to life" },
    { value: 9, suffix: "", label: "Design awards" },
  ],
};

/**
 * THE CLOSE — a final furnished frame behind the invitation.
 * `img` is a still that parallaxes + slowly drifts as you scroll past.
 */
export const CLOSE = {
  eyebrow: "Begin",
  title: ["Let's compose", "yours."],
  copy: "Tell us how you want to live. We'll design the rooms that make it feel inevitable.",
  cta: "Start a project",
  contact: "interiomuseum05@gmail.com",
  img: "/assets/img/project-1.jpg", // the finished, warm-lit room
};

export const PROJECTS = [
  { slug:"skyline-penthouse", img:"/assets/img/project-1.jpg", name:"Skyline Penthouse", place:"Kolkata, IN", year:"2026", area:"3,400 sq ft", category:"Full Home", budget:"₹65–80 lakh · premium range", timeline:"14 months", copy:"A full-home composition above the city — oak, stone and layered light turning a bare shell into a quiet, lived-in residence." },
  { slug:"the-reading-salon", img:"/assets/img/project-2.jpg", name:"The Reading Salon", place:"Kolkata, IN", year:"2025", area:"1,900 sq ft", category:"Living Room", budget:"₹18–25 lakh · mid range", timeline:"7 months", copy:"A living room built around books, low light and long evenings — shelving, seating and shadow in balance." },
  { slug:"garden-apartment", img:"/assets/img/project-3.jpg", name:"Garden Apartment", place:"New Town, Kolkata", year:"2025", area:"2,250 sq ft", category:"Full Home", budget:"₹45–58 lakh · premium range", timeline:"11 months", copy:"Rooms that open to green — plaster, linen and travertine carrying the garden's calm indoors." },
  { slug:"dusk-residence", img:"/assets/img/project-4.jpg", name:"Dusk Residence", place:"Salt Lake, Kolkata", year:"2024", area:"2,800 sq ft", category:"Bedroom", budget:"₹22–30 lakh · mid range", timeline:"9 months", copy:"Bedrooms composed for dusk — smoked glass, warm brass and light that dims to the hour." },
  { slug:"oak-kitchen", img:"/assets/img/work-1.png", name:"The Oak Kitchen", place:"Khardah, WB", year:"2025", area:"520 sq ft", category:"Kitchen", budget:"₹6.5–9 lakh · mid range", timeline:"4 months", copy:"A kitchen in rift-sawn oak and honed stone, detailed joint by joint for daily ritual." },
  { slug:"studio-office", img:"/assets/img/work-5.png", name:"Studio Office", place:"Sector V, Kolkata", year:"2024", area:"1,500 sq ft", category:"Office", budget:"₹25–35 lakh · mid range", timeline:"6 months", copy:"A working studio with the calm of a home — linen, plaster and focus-friendly light." },
];
export const SERVICES = [
  { name:"Living Room", img:"/assets/img/project-2.jpg", copy:"Proportion, seating and light composed around how you gather, read and rest.", points:["Layout & flow","Custom shelving","Layered lighting"] },
  { name:"Bedroom", img:"/assets/img/project-4.jpg", copy:"Quiet rooms for sleep — soft palettes, blackout detail and warm, dimmable light.", points:["Wardrobes & storage","Textiles & linen","Bedside lighting"] },
  { name:"Kitchen", img:"/assets/img/work-1.png", copy:"Kitchens detailed like furniture — stone, oak and brass that age into the room.", points:["Cabinetry design","Stone & surfaces","Appliance planning"] },
  { name:"Full Home", img:"/assets/img/project-1.jpg", copy:"The whole residence in one composition, from empty shell to the evening light.", points:["Interior architecture","Material palette","Furniture & styling"] },
  { name:"Office", img:"/assets/img/work-5.png", copy:"Workplaces with a home's calm — focus, meeting and rest in one plan.", points:["Workstations","Meeting rooms","Acoustic comfort"] },
];
export const PROCESS_STEPS = [
  { n:"01", name:"Consultation", copy:"We listen first — how you live, the light you wake to, what the rooms must hold." },
  { n:"02", name:"Concept & Drawings", copy:"Plans, proportion and flow resolved on paper before anything is built." },
  { n:"03", name:"Materials & Budget", copy:"A palette you can touch, with a clear budget range agreed before work begins." },
  { n:"04", name:"Build & Install", copy:"Joinery, surfaces and lighting installed and detailed joint by joint." },
  { n:"05", name:"Styling & Handover", copy:"Furniture, art and the final layer of light — then the keys, and the evening." },
];
/** PRICING — Indian Rupee (₹), indicative sample rates per sq ft. Edit freely. */
export const PACKAGES = [
  { name:"Single Room", price:"₹1,450–₹1,850 / sq ft", copy:"One room, fully composed.", points:["Design concept & drawings","Material palette","Lighting plan","Styling guidance"] },
  { name:"Full Home", price:"₹1,850–₹2,500 / sq ft", copy:"The complete residence, shell to styling.", points:["Interior architecture","Custom joinery design","Site supervision","Furniture & handover"] },
  { name:"Office", price:"₹1,650–₹2,200 / sq ft", copy:"Workplaces composed for focus.", points:["Space planning","Workstations & meeting","Acoustic & lighting","Install coordination"] },
];
export const FAQS = [
  { q:"How much does an interior project cost?", a:"It depends on area, materials and joinery. Our indicative packages run from ₹1,450 to ₹2,500 per sq ft depending on scope and finish — for example, a 1,000 sq ft home typically falls around ₹18–25 lakh. After a consultation we give a clear budget range in writing before any work begins. (Sample pricing — edit in src/config.ts.)" },
  { q:"How long does a project take?", a:"A single room typically takes 3–5 months from drawings to handover; a full home 9–14 months. Your timeline is agreed in writing at the materials stage." },
  { q:"Do you offer a warranty?", a:"Workmanship is covered for an agreed period after handover, and manufacturer warranties apply to fixtures and appliances. Exact terms are set in your contract. (Template copy.)" },
  { q:"Can you work with our existing furniture?", a:"Yes — we design the emptiness first, then decide together what deserves to stay, be restored, or be replaced." },
  { q:"Where do you work?", a:"We are based in Khardah, near Kolkata, and take projects across Kolkata and West Bengal." },
];
export const TESTIMONIALS = [
  { quote:"They designed the emptiness first — and somehow the room finally feels like us.", name:"Sample client", detail:"Full home · fictional review for template" },
  { quote:"Every joint, every shadow was considered. The kitchen is now our favourite room.", name:"Sample client", detail:"Kitchen · fictional review for template" },
  { quote:"Calm process, clear budget, and light that makes evenings feel composed.", name:"Sample client", detail:"Living room · fictional review for template" },
];
/** THE BLOG — cover images: use 1600×900 (16:9) JPG/WebP, replace `img`/`inlineImg`. */
export const POSTS = [
  {
    slug: "design-the-emptiness-first",
    title: "Design the emptiness first",
    category: "Design Philosophy",
    date: "12 Dec 2026",
    readTime: "5 min read",
    author: "Elena Moretti",
    authorRole: "Principal Designer",
    img: "/assets/img/project-1.jpg",
    inlineImg: "/assets/img/project-2.jpg",
    inlineCaption: "Proportion and light, resolved before a single piece of furniture arrives.",
    copy: "Why proportion and light come before furniture — and how a bare shell tells you what it wants to become.",
    quote: "We design the emptiness first, then everything the emptiness deserves.",
    sections: [
      { heading: "Start with the shell, not the sofa", paragraphs: [
        "A room is not a container. Before choosing a sofa or a stone, we study the emptiness: where light enters, how you cross the space, where the eye rests when you first walk in.",
        "That study decides almost everything that follows — the height of a ceiling detail, the width of a doorway, the exact wall a painting will one day hold. Furniture chosen before proportion is furniture fighting the architecture.",
      ]},
      { heading: "Three questions we ask every room", paragraphs: [
        "On the first visit we ask the space three questions, and we do not draw until it answers.",
      ], list: [
        "Where does the morning light land, and where should breakfast live?",
        "What is the longest sightline — and what deserves to end it?",
        "Where will the room be quietest at night, and what makes it feel that way?",
      ]},
      { heading: "Then, materials earn their place", paragraphs: [
        "Only then do materials earn their place — oak where hands touch, plaster where light lands, brass where evening gathers. A short palette, repeated with discipline, reads as calm rather than sparse.",
        "The result is a home that feels inevitable: nothing added for effect, nothing missing that you would reach for.",
      ]},
    ],
  },
  {
    slug: "a-palette-you-can-touch",
    title: "A palette you can touch",
    category: "Materials",
    date: "28 Nov 2026",
    readTime: "4 min read",
    author: "Marco Bianchi",
    authorRole: "Lighting & Materials Lead",
    img: "/assets/img/work-1.png",
    inlineImg: "/assets/img/work-2.png",
    inlineCaption: "Calacatta marble, book-matched — veining that continues across the joint.",
    copy: "Oak, marble, travertine, brass, linen, smoked glass — choosing materials that age into the room.",
    quote: "Materials should improve with touch and time, not merely survive them.",
    sections: [
      { heading: "Choose materials that age well", paragraphs: [
        "Materials should improve with touch and time. Rift-sawn oak darkens where hands pass, unlacquered brass records your fingerprints into a soft patina, Belgian linen relaxes and softens with every wash.",
        "We avoid finishes that only look good on day one. A home is not a showroom photograph; it is a surface you live against for years.",
      ]},
      { heading: "Keep the palette short", paragraphs: [
        "We keep palettes short — a few things chosen well, repeated with discipline across every room. One timber, one stone, one metal, one textile family is usually enough.",
      ], list: [
        "European oak — rift-sawn and oiled, warm underfoot",
        "Travertine and marble — honed, never polished to a glare",
        "Brushed brass — unlacquered, allowed to change",
        "Linen and smoked glass — softness and shadow",
      ]},
      { heading: "Detail every joint", paragraphs: [
        "A palette succeeds or fails at its joints: where oak meets stone, where plaster turns a corner, where a brass handle meets a timber door. We detail those moments on paper long before they are built.",
      ]},
    ],
  },
  {
    slug: "light-is-the-last-material",
    title: "Light is the last material",
    category: "Lighting",
    date: "14 Nov 2026",
    readTime: "4 min read",
    author: "Marco Bianchi",
    authorRole: "Lighting & Materials Lead",
    img: "/assets/img/project-4.jpg",
    inlineImg: "/assets/img/project-3.jpg",
    inlineCaption: "Layered light at dusk — ambient, task and glow working together.",
    copy: "Layered, warm and dimmable to the hour: lighting as architecture, not decoration.",
    quote: "Light is laid last and felt first.",
    sections: [
      { heading: "Layer it, don't flood it", paragraphs: [
        "Light is laid last and felt first. We layer it — ambient, task and glow — so a room can be bright at noon and candle-quiet at ten in the evening.",
        "A single ceiling fixture flattens everything it touches. Three gentle sources at different heights give a room depth, shadow and mood.",
      ]},
      { heading: "Warmth is a specification", paragraphs: [
        "Colour temperature, dimming range and beam angle are design decisions, not electrical afterthoughts.",
      ], list: [
        "Warm 2700K sources in living and sleeping rooms",
        "Dimmers on every circuit, without exception",
        "Shadow treated as a material, not a problem",
        "Task light exactly where hands and pages are",
      ]},
      { heading: "Design for the hour you live in", paragraphs: [
        "Most homes are lived in after dark. We design the evening first — the lamp by the reading chair, the glow under a shelf, the soft wash on plaster — and let daylight take care of itself.",
      ]},
    ],
  },
];


/** THE TEAM — sample/fictional members for the template. Replace names, roles,
 *  bios, years and `img` (existing /assets/img/… stills) with your real team. */
export const TEAM = {
  eyebrow: "The people",
  title: "Meet the studio.",
  intro: "A small team of designers, architects and makers. Sample profiles for this template — replace with your real team before launch.",
  members: [
    { name: "Elena Moretti", role: "Principal Designer", years: "14 years", initials: "EM", img: "/assets/img/project-1.jpg", tone: "#a67c4f", bio: "Sets the composition for every residence — proportion, light and the quiet confidence of a few things chosen well." },
    { name: "Jonas Keller", role: "Interior Architect", years: "11 years", initials: "JK", img: "/assets/img/project-2.jpg", tone: "#5b5147", bio: "Resolves walls, ceilings and thresholds so the space is right before it is beautiful. Plans first, decoration last." },
    { name: "Priya Nair", role: "Project Manager", years: "9 years", initials: "PN", img: "/assets/img/project-3.jpg", tone: "#b08d57", bio: "Keeps budget, timeline and trades in one calm line — from first drawing to the day the keys change hands." },
    { name: "Marco Bianchi", role: "Lighting & Materials Lead", years: "12 years", initials: "MB", img: "/assets/img/project-4.jpg", tone: "#cdbfa6", bio: "Chooses oak, stone, plaster and brass you can touch, then lays light as the last material in every room." },
  ],
};

/**
 * Social links — Instagram / YouTube / Threads are the real Interio Museum
 * profiles. LinkedIn, X, Discord, Facebook and Pinterest are placeholders:
 * TODO replace "#" with the real profile link when each account is ready.
 */
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/interiomuseum/", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/@interiomuseum", icon: "youtube" },
  { name: "Threads", href: "https://www.threads.com/@interiomuseum", icon: "threads" },
  { name: "LinkedIn", href: "#", icon: "linkedin" }, // TODO replace link
  { name: "X", href: "#", icon: "x" }, // TODO replace link
  { name: "Discord", href: "#", icon: "discord" }, // TODO replace link
  { name: "Facebook", href: "#", icon: "facebook" }, // TODO replace link
  { name: "Pinterest", href: "#", icon: "pinterest" }, // TODO replace link
] as const;
export const FOOTER_LINKS = [
  ["About","/about"],["Services","/services"],["Projects","/projects"],["Process","/process"],
  ["Pricing","/pricing"],["Contact","/contact"],["FAQ","/faq"],["Testimonials","/testimonials"],
  ["Blog","/blog"],["Privacy","/privacy"],["Terms","/terms"],
] as [string,string][];
