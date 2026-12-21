import type { Metadata } from "next"
import AibcLanding from "@/components/landing/foundation-home"
import { pageMetadata } from "@/components/landing/seo"

export const metadata: Metadata = pageMetadata("home")

export default function Home() {
  return <AibcLanding />
}
