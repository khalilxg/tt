import type { Metadata } from "next"
import CaseStudiesPage from "@/components/pages/case-studies"

export const metadata: Metadata = {
  title: "Études de cas",
  description:
    "Scénarios illustratifs de transformation numérique : migration cloud, vision par ordinateur, chaîne logistique.",
}

export default function Page() {
  return <CaseStudiesPage />
}
