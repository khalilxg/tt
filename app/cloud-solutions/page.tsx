import type { Metadata } from "next"
import CloudSolutionsPage from "@/components/pages/cloud-solutions"

export const metadata: Metadata = {
  title: "Cloud Privé & Infrastructure Sécurisée",
  description:
    "Cloud privé local, isolation totale et sécurisation de vos environnements AWS, Azure ou Google Cloud avec AIBC.",
}

export default function Page() {
  return <CloudSolutionsPage />
}
