import { pageMetadata } from "@/lib/seo";
import { MotionProvider } from "@/components/motion";
import { Preloader } from "@/components/preloader";
import { Hero } from "@/components/hero";
import {

  Manifesto,
  Approach,
  Work,
  Materials,
  Stats,
  Close,
} from "@/components/sections";

export const metadata = pageMetadata({
  title: "Interio Museum | Home Interior Design in Kolkata",
  description:
    "Interio Museum designs composed homes in Khardah, Kolkata — living rooms, bedrooms, kitchens and full homes. Clear ₹ pricing per sq ft. Free consultation.",
  path: "/",
});


export default function DemeurePage() {
  return (
    <MotionProvider>
      <Preloader />
      <main className="relative overflow-x-clip">
        <Hero />
        <Manifesto />
        <Approach />
        <Work />
        <Materials />
        <Stats />
        <Close />
      </main>
    </MotionProvider>
  );
}
