import type { Metadata } from "next"
import AppsPage from "@/components/pages/apps"

export const metadata: Metadata = {
  title: "Apps à la demande",
  description:
    "ERP, e-commerce, CRM, IA, automatisation : choisissez vos applications, AIBC livre un serveur dédié complet, sécurisé et opéré.",
}

export default function Page() {
  return <AppsPage />
}
