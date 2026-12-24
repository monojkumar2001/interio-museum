import type { MetadataRoute } from "next";
import { LOGO_DATA_URI } from "@/lib/logo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Interio Museum — Home Interior Design Kolkata",
    short_name: "Interio Museum",
    description:
      "Home interior design studio in Khardah, Kolkata — living rooms, bedrooms, kitchens, full homes and offices.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3ede3",
    theme_color: "#2a211a",
    icons: [
      { src: LOGO_DATA_URI, sizes: "64x64", type: "image/png", purpose: "any" },
    ],
  };
}
