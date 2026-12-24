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
