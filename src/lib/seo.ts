import type { Metadata } from "next";
import { LOGO_DATA_URI } from "./logo";

/**
 * TODO: set NEXT_PUBLIC_SITE_URL to the real production domain
 * (e.g. https://www.interiomuseum.in) before launch — canonical URLs,
 * Open Graph URLs, sitemap and robots all derive from this.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.interiomuseum.com"
).replace(/\/$/, "");

export const SITE_NAME = "Interio Museum";

/** Default share image (1200x630-ish crop served from public assets). */
export const OG_IMAGE = "/assets/img/project-1.jpg";

export const DEFAULT_KEYWORDS = [
  "interior designer Kolkata",
  "home interior design Kolkata",
  "interior design Khardah",
  "best interior designer near me",
  "full home interior India",
  "living room interior design",
  "bedroom interior design",
  "modular kitchen design Kolkata",
  "office interior design Kolkata",
  "interior design cost per sq ft India",
  "Interio Museum",
];

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
};

/** Build complete per-page metadata: title, description, keywords,
 *  canonical, Open Graph, Twitter card and robots. */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = OG_IMAGE,
  type = "website",
}: PageSeo): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords: [...keywords, ...DEFAULT_KEYWORDS],
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Site-wide defaults applied in the root layout. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Interio Museum | Home Interior Design in Kolkata",
    template: "%s",
  },
  description:
    "Interio Museum designs composed homes in Khardah, Kolkata — living rooms, bedrooms, kitchens, full homes and offices. Clear ₹ pricing per sq ft. Book a free consultation.",
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Interior Design",
  icons: {
    icon: [{ url: "/assets/favicon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/assets/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: LOGO_DATA_URI, type: "image/png", sizes: "64x64" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: "Interio Museum | Home Interior Design in Kolkata",
    description:
      "Composed homes in Khardah, Kolkata — living rooms, bedrooms, kitchens, full homes and offices, with clear ₹ pricing per sq ft.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Interio Museum — a composed living room in Kolkata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interio Museum | Home Interior Design in Kolkata",
    description:
      "Composed homes in Khardah, Kolkata, with clear ₹ pricing per sq ft. Book a free consultation.",
    images: [OG_IMAGE],
  },
};

/** LocalBusiness structured data (JSON-LD) for the root layout. */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE_NAME,
  description:
    "Home interior design studio in Khardah, Kolkata — living rooms, bedrooms, kitchens, full homes and offices.",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/img/project-1.jpg`,
  image: `${SITE_URL}${OG_IMAGE}`,
  telephone: "+91-9330350328",
  email: "interiomuseum05@gmail.com",
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Deep Apartment, 12/9, Iswar Choudhury Rd, Nr Kharda Station (platform no 4 side), Opp Muthut Finance Building",
    addressLocality: "Khardah",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
  areaServed: ["Khardah", "Kolkata", "West Bengal", "India"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/interiomuseum/",
    "https://www.youtube.com/@interiomuseum",
    "https://www.threads.com/@interiomuseum",
  ],
  makesOffer: [
    "Living Room Interior Design",
    "Bedroom Interior Design",
    "Kitchen Interior Design",
    "Full Home Interior Design",
    "Office Interior Design",
  ].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};
