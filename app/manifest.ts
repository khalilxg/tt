import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "AIBC · Transformation digitale",
    short_name: "AIBC",
    description: "Cloud privé, IA & Data, solutions web et apps à la demande.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ff3131",
    theme_color: "#ff3131",
    icons: [
      { src: "/icons/aibc-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/aibc-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/aibc-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }
}
