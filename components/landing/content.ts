// All homepage copy lives here, so text can change without touching the layout.

export const general = {
  title: "AIBC",
  tagline: "Transformation digitale",
  description:
    "AIBC accompagne votre transformation digitale : Cloud privé, IA & Data, solutions web et automatisation. Sécurisé, sur mesure, et compréhensible par vos équipes.",
  email: "contact@aibc.tn",
  locations: "Tunisie · International",
}

export const perks = {
  rail: "Transformation digitale",
  bigText:
    "Un partenaire technologique qui reste responsable après la mise en ligne. Sécurisé, sur mesure et pensé pour vos équipes.",
  smallText:
    "Un projet numérique ne se résume pas à livrer du code. Il doit s'intégrer à vos habitudes et protéger les données qu'il manipule.",
  items: [
    { title: "AI & Data", description: "Analyse avancée et automatisation intelligente pour des décisions rapides." },
    { title: "Cloud Privé", description: "Hébergement sécurisé garantissant confidentialité et contrôle total." },
    { title: "Solutions Web & Cloud", description: "Conception sur mesure de plateformes évolutives et performantes." },
    { title: "Consultation Digitale", description: "Aligner vos objectifs avec les meilleures technologies." },
    { title: "Automatisation", description: "Workflows automatisés pour augmenter la productivité." },
    { title: "Analyse Stratégique", description: "Data analytics, BI et prédictions sur vos données business." },
  ],
}

export const tools = {
  cloud: {
    title: "Cloud Privé",
    description:
      "Infrastructure locale, sécurité renforcée et conformité totale. Vos données restent sous votre contrôle.",
  },
  ai: {
    title: "IA & Data",
    description:
      "Machine learning, computer vision et chatbots intelligents, branchés sur vos données réelles.",
  },
  automation: {
    title: "Automatisation",
    description:
      "RPA, workflows et BI pour gagner du temps, réduire les erreurs et suivre l'activité en continu.",
  },
}

export const method = {
  description:
    "Chaque projet est cadré autour de vos priorités réelles : objectifs, responsabilités et critères d'acceptation définis ensemble.",
  audit: { title: "Audit technologique", description: "Un état des lieux clair de vos systèmes, de vos données et de vos priorités métier." },
  architecture: { title: "Architecture sur mesure", description: "Des solutions dimensionnées pour vos usages réels, ni plus ni moins." },
  security: { title: "Sécurité & conformité", description: "Confidentialité, résidence des données et contrôle d'accès dès la conception." },
  demos: { title: "Démonstrations régulières", description: "Des livraisons visibles pour arbitrer tôt et éviter les mauvaises surprises." },
  rollout: { title: "Déploiement progressif", description: "Une transition par étapes des services prioritaires, sans rupture d'activité." },
  iterations: { title: "Itérations", description: "Des allers-retours courts entre vos équipes métier et IT." },
  handover: { title: "Passation documentée", description: "Vos équipes gardent la maîtrise de la solution après la mise en ligne." },
}

export const sectors = {
  title: "Secteurs",
  description: "Des enjeux technologiques concrets, dans des secteurs exigeants.",
  items: [
    { title: "Services financiers", description: "Confidentialité · traçabilité", url: "/case-studies" },
    { title: "Santé", description: "Données sensibles protégées", url: "/case-studies" },
    { title: "E-commerce", description: "Opérations · stocks · demande", url: "/case-studies" },
    { title: "Industrie", description: "Automatisation · supervision", url: "/custom-software" },
    { title: "Commerce", description: "Outils de gestion sur mesure", url: "/custom-software" },
    { title: "Services", description: "Cloud privé · continuité", url: "/cloud-solutions" },
    { title: "IA & Data", description: "/ai-solutions", url: "/ai-solutions" },
    { title: "Consultation", description: "/consultation", url: "/consultation" },
    { title: "Blog", description: "/blog", url: "/blog" },
  ],
}

export const footerWords = [
  ["cloud", "cloud privé", "cloud privé sécurisé", "cloud privé", "cloud"],
  ["ia", "ia & data", "machine learning", "computer vision", "ia & data", "ia"],
  ["web", "web & cloud", "apps sur mesure", "architecture cloud", "performance"],
  ["auto", "automatisation", "rpa & workflows", "bi & analytics", "prédictions"],
]

export const nav = [
  { label: "IA & Data", href: "/ai-solutions" },
  { label: "Cloud Privé", href: "/cloud-solutions" },
  { label: "Web & Cloud", href: "/custom-software" },
  { label: "Études de cas", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
]

// The 8 two-line messages that unfold one after another in the homepage "cascade".
// Keep each line short (about 11 characters) so it stays on one line.
export const cascade: [string, string][] = [
  ["AIBC®", "Digital"],
  ["Investir", "durablement"],
  ["Éducation", "numérique"],
  ["Marchés", "stratégiques"],
  ["Économie", "digitale"],
  ["Partenaire", "de confiance"],
  ["Vision", "long terme"],
  ["AIBC®", "Digital"],
]
