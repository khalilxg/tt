// Sector pages (/secteurs/<slug>). Texts per language live in i18n/*.ts under `sectors.items[<slug>]`.
// Photos: Pexels (free licence, https://www.pexels.com/license/). Apps: names from apps.ts.

import { appCategories, type AppCategorySlug } from "./apps"

export type SectorSlug = "finance" | "sante" | "e-commerce" | "industrie" | "commerce" | "services"

const pexels = (id: number, w = 1800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const sectors: {
  slug: SectorSlug
  images: [string, string]
  /** Apps used by each of the three example projects, in the same order as the texts. */
  projects: [string[], string[], string[]]
}[] = [
  {
    slug: "finance",
    images: [pexels(7698796), pexels(6248959)],
    projects: [
      ["Documenso", "Nextcloud", "Authentik"],
      ["Metabase", "Apache Superset", "Grafana"],
      ["Open WebUI + Ollama", "Dify"],
    ],
  },
  {
    slug: "sante",
    images: [pexels(6129507), pexels(6129502)],
    projects: [
      ["Cal.com", "n8n", "Chatwoot"],
      ["Odoo", "OrangeHRM", "Snipe-IT"],
      ["BookStack", "Moodle", "Wiki.js"],
    ],
  },
  {
    slug: "e-commerce",
    images: [pexels(4440800), pexels(7363199)],
    projects: [
      ["WooCommerce", "Plausible", "Listmonk"],
      ["Chatwoot", "Zammad", "Dify"],
      ["Odoo", "n8n", "Invoice Ninja"],
    ],
  },
  {
    slug: "industrie",
    images: [pexels(11679691), pexels(18293962)],
    projects: [
      ["Odoo", "Snipe-IT"],
      ["Grafana", "Uptime Kuma", "Metabase"],
      ["BookStack", "Moodle", "Docmost"],
    ],
  },
  {
    slug: "commerce",
    images: [pexels(3735168), pexels(4921262)],
    projects: [
      ["Dolibarr", "Invoice Ninja"],
      ["Twenty", "Mautic", "Listmonk"],
      ["WooCommerce", "Cal.com"],
    ],
  },
  {
    slug: "services",
    images: [pexels(6340632), pexels(7979447)],
    projects: [
      ["Plane", "Kimai", "Invoice Ninja"],
      ["Nextcloud", "Mattermost", "Jitsi Meet"],
      ["Twenty", "Documenso", "Formbricks"],
    ],
  },
]

export const sectorBySlug = Object.fromEntries(sectors.map((s) => [s.slug, s])) as Record<SectorSlug, (typeof sectors)[number]>

/** Which catalogue category an app belongs to (first match), for linking app chips. */
export const categoryOfApp: Record<string, AppCategorySlug> = {}
for (const c of appCategories) for (const a of c.apps) categoryOfApp[a.name] ??= c.slug
