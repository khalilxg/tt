import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIBC · Transformation digitale",
    short_name: "AIBC",
    description: "Cloud privé, IA & Data, solutions web et apps à la demande.",
    start_url: "/",
    display: "standalone",
    background_color: "#ff3131",
    theme_color: "#ff3131",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  }
}
