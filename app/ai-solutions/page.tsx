import type { Metadata } from "next"
import AISolutionsPage from "@/components/pages/ai-solutions"

export const metadata: Metadata = {
  title: "IA & Data",
  description:
    "AIBC déploie des solutions d'IA de bout en bout : vision par ordinateur, chatbots et analyse prédictive, de la stratégie à l'implémentation.",
}

export default function Page() {
  return <AISolutionsPage />
}
