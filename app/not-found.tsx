import type { Metadata } from "next"
import NotFoundPage from "@/components/pages/not-found"

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return <NotFoundPage />
}
