import type { MetadataRoute } from "next";
import { person } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name} | ${person.role}`,
    short_name: person.name,
    description: "Portfolio of a data analyst and BI engineer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0f19",
    theme_color: "#0b0f19",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
