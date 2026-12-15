// AIBC Apps catalogue. Every app here is an open-source app available as a one-click
// deployment template on our hosting platform, which is how we deploy it.
// Descriptions per language live in i18n/*.ts under `apps.appDesc[<name>]`; category texts under `apps.cats[<slug>]`.

export type AppCategorySlug =
  | "erp"
  | "ecommerce"
  | "crm"
  | "ai"
  | "automation"
  | "collaboration"
  | "analytics"
  | "learning"
  | "websites"
  | "security"

export type AppEntry = { name: string; template: string }

export const appCategories: { slug: AppCategorySlug; apps: AppEntry[] }[] = [
  {
    slug: "erp",
    apps: [
      { name: "Odoo", template: "odoo" },
      { name: "Dolibarr", template: "dolibarr" },
      { name: "Invoice Ninja", template: "invoice-ninja" },
      { name: "Kimai", template: "kimai" },
      { name: "OrangeHRM", template: "orangehrm" },
      { name: "Snipe-IT", template: "snipe-it" },
    ],
  },
  {
    slug: "ecommerce",
    apps: [
      { name: "WooCommerce", template: "wordpress-with-mariadb" },
      { name: "Vvveb", template: "vvveb-with-mariadb" },
      { name: "Hi.Events", template: "hi-events" },
      { name: "Paymenter", template: "paymenter" },
      { name: "Cal.com", template: "calcom" },
    ],
  },
  {
    slug: "crm",
    apps: [
      { name: "Twenty", template: "twenty" },
      { name: "EspoCRM", template: "espocrm" },
      { name: "Chatwoot", template: "chatwoot" },
      { name: "Zammad", template: "zammad" },
      { name: "Mautic", template: "mautic5" },
      { name: "Listmonk", template: "listmonk" },
    ],
  },
  {
    slug: "ai",
    apps: [
      { name: "Dify", template: "dify" },
      { name: "Open WebUI + Ollama", template: "ollama-with-open-webui" },
      { name: "Flowise", template: "flowise" },
      { name: "Langflow", template: "langflow" },
      { name: "LibreChat", template: "librechat" },
      { name: "Langfuse", template: "langfuse" },
    ],
  },
  {
    slug: "automation",
    apps: [
      { name: "n8n", template: "n8n-with-postgresql" },
      { name: "Activepieces", template: "activepieces" },
      { name: "Windmill", template: "windmill" },
      { name: "Stirling-PDF", template: "stirling-pdf" },
      { name: "Documenso", template: "documenso" },
    ],
  },
  {
    slug: "collaboration",
    apps: [
      { name: "Nextcloud", template: "nextcloud-with-postgres" },
      { name: "Mattermost", template: "mattermost" },
      { name: "Rocket.Chat", template: "rocketchat" },
      { name: "Jitsi Meet", template: "jitsi" },
      { name: "Plane", template: "plane" },
      { name: "Docmost", template: "docmost" },
    ],
  },
  {
    slug: "analytics",
    apps: [
      { name: "Metabase", template: "metabase" },
      { name: "Apache Superset", template: "superset-with-postgresql" },
      { name: "Grafana", template: "grafana" },
      { name: "Plausible", template: "plausible" },
      { name: "Umami", template: "umami" },
      { name: "NocoDB", template: "nocodb" },
    ],
  },
  {
    slug: "learning",
    apps: [
      { name: "Moodle", template: "moodle" },
      { name: "ClassroomIO", template: "classroomio" },
      { name: "BookStack", template: "bookstack" },
      { name: "Wiki.js", template: "wikijs" },
      { name: "LimeSurvey", template: "limesurvey" },
    ],
  },
  {
    slug: "websites",
    apps: [
      { name: "WordPress", template: "wordpress-with-mariadb" },
      { name: "Ghost", template: "ghost" },
      { name: "Directus", template: "directus" },
      { name: "Strapi", template: "strapi" },
      { name: "Formbricks", template: "formbricks" },
    ],
  },
  {
    slug: "security",
    apps: [
      { name: "Vaultwarden", template: "vaultwarden" },
      { name: "Passbolt", template: "passbolt" },
      { name: "Authentik", template: "authentik" },
      { name: "Keycloak", template: "keycloak" },
      { name: "Uptime Kuma", template: "uptime-kuma" },
      { name: "Duplicati", template: "duplicati" },
    ],
  },
]

export const categoryBySlug = Object.fromEntries(appCategories.map((c) => [c.slug, c])) as Record<
  AppCategorySlug,
  (typeof appCategories)[number]
>
