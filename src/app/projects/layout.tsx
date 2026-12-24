import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Interior Design Projects in Kolkata | Interio Museum",
  description:
    "Selected home interior projects by Interio Museum in Kolkata — full homes, living rooms, bedrooms, kitchens and offices with area, ₹ budget and timeline.",
  path: "/projects",
});

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
