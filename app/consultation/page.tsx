import type { Metadata } from "next"
import ConsultationPage from "@/components/pages/consultation"

export const metadata: Metadata = {
  title: "Consultation Digitale",
  description:
    "Planifiez votre consultation digitale avec AIBC : IA, Cloud ou Automatisation. Contact : contact@aibc.tn.",
}

export default function Page() {
  return <ConsultationPage />
}
