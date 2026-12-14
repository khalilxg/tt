import type { Metadata } from "next"
import CustomSoftwarePage from "@/components/pages/custom-software"

export const metadata: Metadata = {
  title: "Solutions Web & Cloud Sur Mesure",
  description:
    "Développement web, applications mobiles et logiciels de gestion sur mesure : des plateformes performantes, accessibles et évolutives.",
}

export default function Page() {
  return <CustomSoftwarePage />
}
