// AIBC Apps catalogue. Every app here is an open-source app available as a one-click
// template in Coolify (github.com/coollabsio/coolify, templates/compose), which is how we deploy it.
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

export type AppEntry = { name: string; coolify: string }

export const appCategories: { slug: AppCategorySlug; apps: AppEntry[] }[] = [
  {
    slug: "erp",
    apps: [
      { name: "Odoo", coolify: "odoo" },
      { name: "Dolibarr", coolify: "dolibarr" },
      { name: "Invoice Ninja", coolify: "invoice-ninja" },
      { name: "Kimai", coolify: "kimai" },
      { name: "OrangeHRM", coolify: "orangehrm" },
      { name: "Snipe-IT", coolify: "snipe-it" },
    ],
  },
  {
    slug: "ecommerce",
    apps: [
      { name: "WooCommerce", coolify: "wordpress-with-mariadb" },
      { name: "Vvveb", coolify: "vvveb-with-mariadb" },
      { name: "Hi.Events", coolify: "hi-events" },
      { name: "Paymenter", coolify: "paymenter" },
      { name: "Cal.com", coolify: "calcom" },
    ],
  },
  {
    slug: "crm",
    apps: [
      { name: "Twenty", coolify: "twenty" },
      { name: "EspoCRM", coolify: "espocrm" },
      { name: "Chatwoot", coolify: "chatwoot" },
      { name: "Zammad", coolify: "zammad" },
      { name: "Mautic", coolify: "mautic5" },
      { name: "Listmonk", coolify: "listmonk" },
    ],
  },
  {
    slug: "ai",
    apps: [
      { name: "Dify", coolify: "dify" },
      { name: "Open WebUI + Ollama", coolify: "ollama-with-open-webui" },
      { name: "Flowise", coolify: "flowise" },
      { name: "Langflow", coolify: "langflow" },
      { name: "LibreChat", coolify: "librechat" },
      { name: "AnythingLLM", coolify: "anythingllm" },
      { name: "Langfuse", coolify: "langfuse" },
    ],
  },
  {
    slug: "automation",
    apps: [
      { name: "n8n", coolify: "n8n-with-postgresql" },
      { name: "Activepieces", coolify: "activepieces" },
      { name: "Windmill", coolify: "windmill" },
      { name: "Stirling-PDF", coolify: "stirling-pdf" },
      { name: "Documenso", coolify: "documenso" },
    ],
  },
  {
    slug: "collaboration",
    apps: [
      { name: "Nextcloud", coolify: "nextcloud-with-postgres" },
      { name: "Mattermost", coolify: "mattermost" },
      { name: "Rocket.Chat", coolify: "rocketchat" },
      { name: "Jitsi Meet", coolify: "jitsi" },
      { name: "Plane", coolify: "plane" },
      { name: "Docmost", coolify: "docmost" },
    ],
  },
  {
    slug: "analytics",
    apps: [
      { name: "Metabase", coolify: "metabase" },
      { name: "Apache Superset", coolify: "superset-with-postgresql" },
      { name: "Grafana", coolify: "grafana" },
      { name: "Plausible", coolify: "plausible" },
      { name: "Umami", coolify: "umami" },
      { name: "NocoDB", coolify: "nocodb" },
    ],
  },
  {
    slug: "learning",
    apps: [
      { name: "Moodle", coolify: "moodle" },
      { name: "ClassroomIO", coolify: "classroomio" },
      { name: "BookStack", coolify: "bookstack" },
      { name: "Wiki.js", coolify: "wikijs" },
      { name: "LimeSurvey", coolify: "limesurvey" },
    ],
  },
  {
    slug: "websites",
    apps: [
      { name: "WordPress", coolify: "wordpress-with-mariadb" },
      { name: "Ghost", coolify: "ghost" },
      { name: "Directus", coolify: "directus" },
      { name: "Strapi", coolify: "strapi" },
      { name: "Formbricks", coolify: "formbricks" },
    ],
  },
  {
    slug: "security",
    apps: [
      { name: "Vaultwarden", coolify: "vaultwarden" },
      { name: "Passbolt", coolify: "passbolt" },
      { name: "Authentik", coolify: "authentik" },
      { name: "Keycloak", coolify: "keycloak" },
      { name: "Uptime Kuma", coolify: "uptime-kuma" },
      { name: "Duplicati", coolify: "duplicati" },
    ],
  },
]

export const categoryBySlug = Object.fromEntries(appCategories.map((c) => [c.slug, c])) as Record<
  AppCategorySlug,
  (typeof appCategories)[number]
>
