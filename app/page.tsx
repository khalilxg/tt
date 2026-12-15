import type { Metadata } from "next"
import AibcLanding from "@/components/landing/aibc-landing"
import { pageMetadata } from "@/components/landing/seo"

export const metadata: Metadata = pageMetadata("home")

export default function Home() {
  return <AibcLanding />
}
