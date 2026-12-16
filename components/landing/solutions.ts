// Solution pages (/solutions/<slug>): one page per thing people search for
// ("création site web Tunisie", "ERP Tunisie", "software development Tunisia"...).
// Same slugs in every language. Related apps point to catalogue categories (apps.ts).
import type { AppCategorySlug } from "./apps"
import type { Lang } from "./i18n/paths"

export type SolutionText = {
  title: string // page title for search engines
  name: string // short name (menus, breadcrumbs)
  lines: string[] // big hero lines
  lead: string
  intro: string
  deliver: { title: string; text: string }[]
  faq: { q: string; a: string }[]
}

export const solutionMeta = [
  { slug: "creation-site-web", apps: ["websites", "analytics"] as AppCategorySlug[], related: "/custom-software" },
  { slug: "developpement-application", apps: ["automation", "ai"] as AppCategorySlug[], related: "/custom-software" },
  { slug: "hebergement-cloud", apps: ["security", "collaboration"] as AppCategorySlug[], related: "/cloud-solutions" },
  { slug: "erp", apps: ["erp", "analytics"] as AppCategorySlug[], related: "/apps/erp" },
  { slug: "boutique-en-ligne", apps: ["ecommerce", "crm"] as AppCategorySlug[], related: "/apps/ecommerce" },
  { slug: "transformation-digitale", apps: ["ai", "automation"] as AppCategorySlug[], related: "/consultation" },
] as const

export type SolutionSlug = (typeof solutionMeta)[number]["slug"]

export const solutionLabels: Record<Lang, { section: string; deliver: string; faq: string; apps: string; process: string; cta: string; more: string; all: string }> = {
  fr: { section: "Solutions", deliver: "Ce que nous livrons", faq: "Questions fréquentes", apps: "Apps associées", process: "Notre méthode", cta: "Demander un devis", more: "En savoir plus", all: "Toutes nos solutions" },
  en: { section: "Solutions", deliver: "What we deliver", faq: "Frequently asked questions", apps: "Related apps", process: "Our method", cta: "Request a quote", more: "Learn more", all: "All our solutions" },
  de: { section: "Lösungen", deliver: "Was wir liefern", faq: "Häufige Fragen", apps: "Passende Apps", process: "Unsere Methode", cta: "Angebot anfragen", more: "Mehr erfahren", all: "Alle unsere Lösungen" },
}

export const solutions: Record<Lang, Record<SolutionSlug, SolutionText>> = {
  fr: {
    "creation-site-web": {
      title: "Création de site web en Tunisie",
      name: "Création de site web",
      lines: ["Sites", "web"],
      lead: "Sites vitrines, sites d'entreprise et plateformes sur mesure, rapides, sécurisés et faciles à mettre à jour.",
      intro: "AIBC conçoit et développe des sites web pour les entreprises en Tunisie et à l'international : du site vitrine au portail métier. Chaque site est pensé pour être trouvé sur Google, rapide sur mobile et simple à faire évoluer par vos équipes.",
      deliver: [
        { title: "Design sur mesure", text: "Une identité visuelle propre à votre marque, adaptée au mobile, à la tablette et à l'ordinateur." },
        { title: "Référencement naturel", text: "Structure, titres, vitesse et données pour les moteurs de recherche, dès la conception." },
        { title: "Contenu modifiable", text: "Un back-office (WordPress, Directus ou sur mesure) pour mettre à jour vos pages sans développeur." },
        { title: "Hébergement et sécurité", text: "Mise en ligne sur un serveur sécurisé, certificats SSL, sauvegardes et suivi." },
      ],
      faq: [
        { q: "Combien coûte la création d'un site web ?", a: "Le prix dépend du nombre de pages, des fonctionnalités et des langues. Après un premier échange, nous vous remettons un devis détaillé avec le périmètre et le calendrier." },
        { q: "Combien de temps faut-il pour créer un site ?", a: "Un site vitrine prend généralement quelques semaines ; une plateforme sur mesure davantage. Le calendrier est fixé ensemble lors du cadrage." },
        { q: "Mon site sera-t-il bien référencé sur Google ?", a: "Le site est construit selon les bonnes pratiques du référencement : structure, vitesse, balises et plan du site. Le classement dépend aussi de votre contenu et des liens vers votre site, que nous pouvons vous aider à développer." },
        { q: "Pourrai-je modifier le site moi-même ?", a: "Oui. Nous installons un outil de gestion de contenu adapté et formons vos équipes à son utilisation." },
      ],
    },
    "developpement-application": {
      title: "Développement d'applications web et mobiles en Tunisie",
      name: "Développement d'applications",
      lines: ["Appli-", "cations"],
      lead: "Applications web, mobiles et outils métier développés sur mesure pour automatiser votre activité.",
      intro: "Vous avez un processus à digitaliser, un service à proposer en ligne ou un outil interne à construire ? AIBC développe des applications web et mobiles (React, Next.js, Node.js, React Native, Flutter) pour les entreprises en Tunisie et à l'international, avec un suivi après la mise en ligne.",
      deliver: [
        { title: "Applications web", text: "Portails clients, plateformes de réservation, tableaux de bord et outils internes." },
        { title: "Applications mobiles", text: "Applications iOS et Android natives ou hybrides, publiées sur les stores." },
        { title: "Intégrations", text: "Connexion à vos outils existants : ERP, CRM, paiement, API et bases de données." },
        { title: "Maintenance et évolution", text: "Corrections, mises à jour de sécurité et nouvelles fonctionnalités après le lancement." },
      ],
      faq: [
        { q: "Combien coûte le développement d'une application ?", a: "Le coût dépend des fonctionnalités, des plateformes visées et des intégrations. Nous établissons un devis détaillé après un cadrage de votre besoin." },
        { q: "Faut-il un cahier des charges complet ?", a: "Non. Quelques informations sur votre objectif et vos utilisateurs suffisent pour commencer ; nous précisons le reste ensemble." },
        { q: "Qui est propriétaire du code ?", a: "Le code développé pour votre projet vous appartient, avec la documentation nécessaire pour le faire évoluer." },
        { q: "Travaillez-vous avec des entreprises hors de Tunisie ?", a: "Oui. Nous travaillons à distance avec des clients en Europe et ailleurs, en français, en anglais et en allemand." },
      ],
    },
    "hebergement-cloud": {
      title: "Hébergement cloud privé en Tunisie",
      name: "Hébergement cloud",
      lines: ["Héberge-", "ment cloud"],
      lead: "Serveurs dédiés et cloud privé sécurisés pour vos sites, applications et données.",
      intro: "AIBC héberge vos sites, applications et données sur une infrastructure privée sécurisée, en Tunisie ou chez le fournisseur de votre choix. Nous nous occupons de l'installation, de la sécurité, des sauvegardes et de la supervision, pour que vos services restent disponibles.",
      deliver: [
        { title: "Serveur dédié ou cloud privé", text: "Une infrastructure dimensionnée pour vos besoins, isolée des autres clients." },
        { title: "Sécurité", text: "Pare-feu, mises à jour, chiffrement, certificats SSL et contrôle des accès." },
        { title: "Sauvegardes", text: "Sauvegardes chiffrées et planifiées, avec des restaurations testées régulièrement." },
        { title: "Supervision 24/7", text: "Surveillance de la disponibilité, alertes et intervention de nos équipes." },
      ],
      faq: [
        { q: "Où sont hébergées mes données ?", a: "Sur le Cloud Privé AIBC en Tunisie ou chez le fournisseur que vous choisissez. Vous savez toujours où se trouvent vos données." },
        { q: "Pouvez-vous migrer mon site ou mon application existante ?", a: "Oui. Nous préparons une migration par étapes, avec des tests, pour limiter les interruptions." },
        { q: "Sécurisez-vous aussi AWS, Azure ou Google Cloud ?", a: "Oui : audit de sécurité, gestion des accès, pare-feu applicatif, sauvegardes et plan de reprise." },
        { q: "Que se passe-t-il en cas de panne ?", a: "La supervision nous alerte, nous intervenons, et les sauvegardes testées permettent de restaurer les services." },
      ],
    },
    erp: {
      title: "ERP pour entreprises en Tunisie : Odoo, Dolibarr et sur mesure",
      name: "ERP pour entreprises",
      lines: ["ERP"],
      lead: "Ventes, achats, stocks, comptabilité et RH réunis dans un seul système, hébergé sur votre serveur.",
      intro: "Un ERP centralise la gestion de votre entreprise. AIBC installe, configure et adapte des ERP open source reconnus (Odoo, Dolibarr) sur un serveur dédié, sans abonnement par utilisateur, et forme vos équipes à les utiliser.",
      deliver: [
        { title: "Choix de l'ERP", text: "Odoo, Dolibarr ou une solution sur mesure, selon votre taille et vos processus." },
        { title: "Configuration", text: "Paramétrage de vos produits, clients, fournisseurs, stocks, factures et droits d'accès." },
        { title: "Reprise des données", text: "Import de vos données existantes depuis vos fichiers ou anciens logiciels." },
        { title: "Formation et suivi", text: "Formation de vos équipes, support et évolutions après la mise en service." },
      ],
      faq: [
        { q: "Quel ERP choisir pour une PME ?", a: "Dolibarr convient bien aux PME qui cherchent la simplicité ; Odoo couvre davantage de besoins et de modules. Nous vous conseillons après avoir étudié vos processus." },
        { q: "Faut-il payer des licences par utilisateur ?", a: "Les versions open source installées sur votre serveur ne demandent pas d'abonnement par utilisateur. Certains modules spécifiques peuvent avoir leur propre licence : nous le vérifions avec vous." },
        { q: "Peut-on reprendre nos données Excel ?", a: "Oui. Nous préparons et importons vos données (clients, articles, stocks, historique) lors de la mise en place." },
        { q: "L'ERP peut-il se connecter à notre boutique en ligne ?", a: "Oui. Commandes, stocks et factures peuvent être synchronisés automatiquement avec votre site e-commerce." },
      ],
    },
    "boutique-en-ligne": {
      title: "Créer une boutique en ligne en Tunisie",
      name: "Boutique en ligne",
      lines: ["Boutique", "en ligne"],
      lead: "Une boutique e-commerce complète, avec paiement, gestion des stocks et marketing, sur une plateforme qui vous appartient.",
      intro: "AIBC crée des boutiques en ligne pour les commerçants et les marques en Tunisie et à l'international : catalogue, panier, paiement, livraison et suivi des commandes. La boutique est hébergée sur votre serveur, sans commission de plateforme.",
      deliver: [
        { title: "Boutique complète", text: "Catalogue, fiches produits, panier, paiement en ligne et comptes clients (WooCommerce ou sur mesure)." },
        { title: "Stocks et commandes", text: "Suivi des commandes et des stocks, relié si besoin à votre ERP." },
        { title: "Marketing", text: "Newsletters, statistiques de visite et outils de fidélisation." },
        { title: "Support client", text: "Chat, e-mail et WhatsApp réunis dans un seul outil." },
      ],
      faq: [
        { q: "Quels moyens de paiement sont possibles ?", a: "Cela dépend de votre pays et de votre banque. Nous intégrons les solutions de paiement disponibles pour votre activité ainsi que le paiement à la livraison si besoin." },
        { q: "Pourquoi ne pas utiliser une plateforme en ligne classique ?", a: "Une boutique hébergée sur votre serveur évite les commissions et abonnements des plateformes, et vous garde propriétaire de vos données clients." },
        { q: "Combien coûte une boutique en ligne ?", a: "Le prix dépend du nombre de produits, des intégrations et du design. Nous vous remettons un devis détaillé après un premier échange." },
        { q: "Pourrai-je ajouter mes produits moi-même ?", a: "Oui. Vous gérez vos produits, prix et promotions depuis un back-office simple, et nous formons vos équipes." },
      ],
    },
    "transformation-digitale": {
      title: "Agence de transformation digitale en Tunisie",
      name: "Transformation digitale",
      lines: ["Transfor-", "mation"],
      lead: "Un partenaire pour moderniser vos outils, automatiser vos processus et exploiter vos données, étape par étape.",
      intro: "AIBC accompagne les entreprises, en Tunisie et à l'international, dans leur transformation digitale : audit, choix des outils, développement, cloud, IA et automatisation. Nous avançons par étapes mesurables, en restant responsables après la mise en ligne.",
      deliver: [
        { title: "Audit et feuille de route", text: "Un état des lieux de vos outils et processus, et des priorités chiffrées." },
        { title: "Outils et applications", text: "Sites, applications, ERP, CRM et automatisations adaptés à votre activité." },
        { title: "Cloud et sécurité", text: "Une infrastructure sécurisée pour vos données et vos services." },
        { title: "IA et données", text: "Tableaux de bord, assistants IA et automatisation intelligente." },
      ],
      faq: [
        { q: "Par où commencer une transformation digitale ?", a: "Par un audit de vos processus et outils actuels, pour identifier les gains rapides et les chantiers prioritaires." },
        { q: "Faut-il tout changer d'un coup ?", a: "Non. Nous avançons par étapes, en commençant par ce qui apporte le plus de valeur, sans interrompre votre activité." },
        { q: "Travaillez-vous avec les PME ?", a: "Oui. Nous adaptons les solutions à la taille et au budget de chaque entreprise, des PME aux grands comptes." },
        { q: "Comment se passe le premier échange ?", a: "Vous nous présentez votre activité et vos objectifs ; nous identifions ensemble une première étape utile, sans engagement." },
      ],
    },
  },
  en: {
    "creation-site-web": {
      title: "Website development in Tunisia",
      name: "Website development",
      lines: ["Web-", "sites"],
      lead: "Corporate websites and custom platforms that are fast, secure and easy to update.",
      intro: "AIBC designs and builds websites for companies in Tunisia and abroad, from corporate sites to business portals. As a nearshore partner for European companies, we combine Mediterranean time zones with French, English and German project management. Every site is built to be found on Google, fast on mobile and easy for your team to evolve.",
      deliver: [
        { title: "Custom design", text: "A visual identity of your own, adapted to mobile, tablet and desktop." },
        { title: "Search engine optimisation", text: "Structure, titles, speed and data for search engines, from day one." },
        { title: "Editable content", text: "A back office (WordPress, Directus or custom) to update pages without a developer." },
        { title: "Hosting and security", text: "Launch on a secure server, SSL certificates, backups and monitoring." },
      ],
      faq: [
        { q: "How much does a website cost?", a: "It depends on the number of pages, features and languages. After a first conversation we send a detailed quote with scope and timeline." },
        { q: "How long does it take?", a: "A corporate site usually takes a few weeks; a custom platform longer. We set the timeline together during scoping." },
        { q: "Will my site rank on Google?", a: "The site follows search best practices: structure, speed, tags and sitemap. Rankings also depend on your content and on links to your site, which we can help you build." },
        { q: "Do you work with companies outside Tunisia?", a: "Yes. We work remotely with clients in Europe and elsewhere, in French, English and German." },
      ],
    },
    "developpement-application": {
      title: "Web and mobile app development in Tunisia",
      name: "App development",
      lines: ["App", "development"],
      lead: "Custom web apps, mobile apps and business tools that automate your operations.",
      intro: "Need to digitise a process, offer a service online or build an internal tool? AIBC develops web and mobile applications (React, Next.js, Node.js, React Native, Flutter) for companies in Tunisia and Europe. Working with a nearshore team in Tunisia gives you close time zones, direct communication and ongoing support after launch.",
      deliver: [
        { title: "Web applications", text: "Customer portals, booking platforms, dashboards and internal tools." },
        { title: "Mobile apps", text: "Native or hybrid iOS and Android apps, published on the stores." },
        { title: "Integrations", text: "Connections to your existing tools: ERP, CRM, payments, APIs and databases." },
        { title: "Maintenance and evolution", text: "Fixes, security updates and new features after launch." },
      ],
      faq: [
        { q: "How much does app development cost?", a: "It depends on features, target platforms and integrations. We provide a detailed quote after scoping your needs." },
        { q: "Do I need a full specification?", a: "No. A few details about your goal and users are enough to start; we refine the rest together." },
        { q: "Who owns the code?", a: "The code developed for your project belongs to you, with the documentation needed to evolve it." },
        { q: "Why a development partner in Tunisia?", a: "Tunisia offers strong engineering talent, a time zone close to Europe and teams that work in French, English and German." },
      ],
    },
    "hebergement-cloud": {
      title: "Private cloud hosting in Tunisia",
      name: "Cloud hosting",
      lines: ["Cloud", "hosting"],
      lead: "Secure dedicated servers and private cloud for your websites, applications and data.",
      intro: "AIBC hosts your websites, applications and data on secure private infrastructure, in Tunisia or with the provider of your choice. We handle setup, security, backups and monitoring so your services stay available.",
      deliver: [
        { title: "Dedicated server or private cloud", text: "Infrastructure sized for your needs and isolated from other customers." },
        { title: "Security", text: "Firewall, updates, encryption, SSL certificates and access control." },
        { title: "Backups", text: "Encrypted, scheduled backups with regularly tested restores." },
        { title: "24/7 monitoring", text: "Uptime monitoring, alerts and intervention by our team." },
      ],
      faq: [
        { q: "Where is my data hosted?", a: "On AIBC Private Cloud in Tunisia or with the provider you choose. You always know where your data is." },
        { q: "Can you migrate my existing site or app?", a: "Yes. We plan a step-by-step migration with tests to limit downtime." },
        { q: "Do you also secure AWS, Azure or Google Cloud?", a: "Yes: security audit, access management, web application firewall, backups and recovery plan." },
        { q: "What happens during an outage?", a: "Monitoring alerts us, we intervene, and tested backups let us restore services." },
      ],
    },
    erp: {
      title: "ERP for companies in Tunisia: Odoo, Dolibarr and custom",
      name: "ERP for companies",
      lines: ["ERP"],
      lead: "Sales, purchasing, inventory, accounting and HR in one system, hosted on your server.",
      intro: "An ERP centralises how your company runs. AIBC installs, configures and adapts proven open-source ERPs (Odoo, Dolibarr) on a dedicated server, with no per-user subscription, and trains your teams to use them.",
      deliver: [
        { title: "Choosing the ERP", text: "Odoo, Dolibarr or a custom solution, depending on your size and processes." },
        { title: "Configuration", text: "Setting up your products, customers, suppliers, stock, invoices and access rights." },
        { title: "Data migration", text: "Importing your existing data from spreadsheets or previous software." },
        { title: "Training and support", text: "Team training, support and improvements after go-live." },
      ],
      faq: [
        { q: "Which ERP suits an SME?", a: "Dolibarr suits SMEs looking for simplicity; Odoo covers more needs and modules. We advise after studying your processes." },
        { q: "Are there per-user licences?", a: "Open-source editions installed on your server need no per-user subscription. Some specific modules may have their own licence: we check this with you." },
        { q: "Can you import our spreadsheets?", a: "Yes. We prepare and import your data (customers, products, stock, history) during setup." },
        { q: "Can the ERP connect to our online store?", a: "Yes. Orders, stock and invoices can sync automatically with your e-commerce site." },
      ],
    },
    "boutique-en-ligne": {
      title: "Build an online store in Tunisia",
      name: "Online store",
      lines: ["Online", "store"],
      lead: "A complete e-commerce store with payments, inventory and marketing, on a platform you own.",
      intro: "AIBC builds online stores for retailers and brands in Tunisia and abroad: catalogue, cart, payments, delivery and order tracking. The store runs on your own server, with no platform commission.",
      deliver: [
        { title: "Complete store", text: "Catalogue, product pages, cart, online payment and customer accounts (WooCommerce or custom)." },
        { title: "Stock and orders", text: "Order and stock tracking, connected to your ERP if needed." },
        { title: "Marketing", text: "Newsletters, visitor analytics and loyalty tools." },
        { title: "Customer support", text: "Chat, email and WhatsApp in a single tool." },
      ],
      faq: [
        { q: "Which payment methods are possible?", a: "It depends on your country and bank. We integrate the payment solutions available for your business, plus cash on delivery if needed." },
        { q: "Why not use a standard hosted platform?", a: "A store on your own server avoids platform commissions and subscriptions, and you keep ownership of your customer data." },
        { q: "How much does an online store cost?", a: "It depends on the number of products, integrations and design. We send a detailed quote after a first conversation." },
        { q: "Can I add products myself?", a: "Yes. You manage products, prices and promotions from a simple back office, and we train your team." },
      ],
    },
    "transformation-digitale": {
      title: "Digital transformation partner in Tunisia",
      name: "Digital transformation",
      lines: ["Digital", "transformation"],
      lead: "A partner to modernise your tools, automate your processes and use your data, step by step.",
      intro: "AIBC supports companies in Tunisia and internationally through their digital transformation: audit, tool selection, development, cloud, AI and automation. We move in measurable steps and stay accountable after go-live.",
      deliver: [
        { title: "Audit and roadmap", text: "A review of your tools and processes, with costed priorities." },
        { title: "Tools and applications", text: "Websites, apps, ERP, CRM and automations suited to your business." },
        { title: "Cloud and security", text: "Secure infrastructure for your data and services." },
        { title: "AI and data", text: "Dashboards, AI assistants and intelligent automation." },
      ],
      faq: [
        { q: "Where should a digital transformation start?", a: "With an audit of your current processes and tools, to find quick wins and priority projects." },
        { q: "Do we have to change everything at once?", a: "No. We move in steps, starting with what brings the most value, without disrupting your business." },
        { q: "Do you work with SMEs?", a: "Yes. We adapt solutions to each company's size and budget, from SMEs to large organisations." },
        { q: "What happens in the first conversation?", a: "You present your business and goals; together we identify a useful first step, with no commitment." },
      ],
    },
  },
  de: {
    "creation-site-web": {
      title: "Webentwicklung in Tunesien",
      name: "Webentwicklung",
      lines: ["Web-", "sites"],
      lead: "Unternehmenswebsites und individuelle Plattformen: schnell, sicher und einfach zu pflegen.",
      intro: "AIBC konzipiert und entwickelt Websites für Unternehmen in Tunesien und im Ausland, von der Unternehmensseite bis zum Fachportal. Als Nearshore-Partner für europäische Unternehmen verbinden wir eine nahe Zeitzone mit Projektmanagement auf Deutsch, Englisch und Französisch. Jede Website ist für Google gebaut, schnell auf dem Smartphone und leicht weiterzuentwickeln.",
      deliver: [
        { title: "Individuelles Design", text: "Ein eigener visueller Auftritt, optimiert für Smartphone, Tablet und Desktop." },
        { title: "Suchmaschinenoptimierung", text: "Struktur, Titel, Geschwindigkeit und Daten für Suchmaschinen von Anfang an." },
        { title: "Pflegbare Inhalte", text: "Ein Backoffice (WordPress, Directus oder individuell), um Seiten ohne Entwickler zu ändern." },
        { title: "Hosting und Sicherheit", text: "Veröffentlichung auf einem sicheren Server, SSL-Zertifikate, Backups und Überwachung." },
      ],
      faq: [
        { q: "Was kostet eine Website?", a: "Das hängt von Seitenzahl, Funktionen und Sprachen ab. Nach einem ersten Gespräch erhalten Sie ein detailliertes Angebot mit Umfang und Zeitplan." },
        { q: "Wie lange dauert die Umsetzung?", a: "Eine Unternehmensseite dauert meist einige Wochen, eine individuelle Plattform länger. Den Zeitplan legen wir gemeinsam fest." },
        { q: "Wird meine Website bei Google gefunden?", a: "Die Website folgt den Regeln guter Suchmaschinenoptimierung. Das Ranking hängt zudem von Ihren Inhalten und Verlinkungen ab, bei denen wir Sie unterstützen können." },
        { q: "Arbeiten Sie mit Unternehmen in Deutschland?", a: "Ja. Wir arbeiten remote mit Kunden in Europa, auf Deutsch, Englisch und Französisch." },
      ],
    },
    "developpement-application": {
      title: "Web- und App-Entwicklung in Tunesien",
      name: "App-Entwicklung",
      lines: ["App-Ent-", "wicklung"],
      lead: "Individuelle Web-Apps, mobile Apps und Fachanwendungen, die Ihre Abläufe automatisieren.",
      intro: "Sie möchten einen Prozess digitalisieren, einen Dienst online anbieten oder ein internes Tool bauen? AIBC entwickelt Web- und Mobile-Anwendungen (React, Next.js, Node.js, React Native, Flutter) für Unternehmen in Tunesien und Europa. Ein Nearshore-Team in Tunesien bietet eine nahe Zeitzone, direkte Kommunikation und Betreuung nach dem Go-live.",
      deliver: [
        { title: "Webanwendungen", text: "Kundenportale, Buchungsplattformen, Dashboards und interne Tools." },
        { title: "Mobile Apps", text: "Native oder hybride Apps für iOS und Android, veröffentlicht in den Stores." },
        { title: "Integrationen", text: "Anbindung an Ihre Systeme: ERP, CRM, Zahlungen, APIs und Datenbanken." },
        { title: "Wartung und Weiterentwicklung", text: "Fehlerbehebung, Sicherheitsupdates und neue Funktionen nach dem Start." },
      ],
      faq: [
        { q: "Was kostet die Entwicklung einer App?", a: "Das hängt von Funktionen, Zielplattformen und Integrationen ab. Nach einer Bedarfsklärung erhalten Sie ein detailliertes Angebot." },
        { q: "Brauche ich ein vollständiges Lastenheft?", a: "Nein. Einige Angaben zu Ziel und Nutzern genügen für den Start; den Rest klären wir gemeinsam." },
        { q: "Wem gehört der Code?", a: "Der für Ihr Projekt entwickelte Code gehört Ihnen, mit der nötigen Dokumentation zur Weiterentwicklung." },
        { q: "Warum ein Entwicklungspartner in Tunesien?", a: "Tunesien bietet starke Entwickler, eine Zeitzone nahe Mitteleuropa und Teams, die auf Deutsch, Englisch und Französisch arbeiten." },
      ],
    },
    "hebergement-cloud": {
      title: "Private-Cloud-Hosting in Tunesien",
      name: "Cloud-Hosting",
      lines: ["Cloud-", "Hosting"],
      lead: "Sichere dedizierte Server und Private Cloud für Ihre Websites, Anwendungen und Daten.",
      intro: "AIBC hostet Ihre Websites, Anwendungen und Daten auf einer sicheren privaten Infrastruktur, in Tunesien oder bei einem Anbieter Ihrer Wahl. Wir übernehmen Einrichtung, Sicherheit, Backups und Überwachung, damit Ihre Dienste verfügbar bleiben.",
      deliver: [
        { title: "Dedizierter Server oder Private Cloud", text: "Eine Infrastruktur passend zu Ihrem Bedarf, getrennt von anderen Kunden." },
        { title: "Sicherheit", text: "Firewall, Updates, Verschlüsselung, SSL-Zertifikate und Zugriffskontrolle." },
        { title: "Backups", text: "Verschlüsselte, geplante Backups mit regelmäßig getesteter Wiederherstellung." },
        { title: "Überwachung rund um die Uhr", text: "Verfügbarkeitsüberwachung, Alarme und Eingreifen durch unser Team." },
      ],
      faq: [
        { q: "Wo werden meine Daten gehostet?", a: "In der AIBC Private Cloud in Tunesien oder bei einem Anbieter Ihrer Wahl. Sie wissen immer, wo Ihre Daten liegen." },
        { q: "Können Sie meine bestehende Website oder App migrieren?", a: "Ja. Wir planen eine schrittweise Migration mit Tests, um Ausfälle zu minimieren." },
        { q: "Sichern Sie auch AWS, Azure oder Google Cloud ab?", a: "Ja: Sicherheitsaudit, Zugriffsverwaltung, Web Application Firewall, Backups und Notfallplan." },
        { q: "Was passiert bei einem Ausfall?", a: "Die Überwachung alarmiert uns, wir greifen ein, und getestete Backups ermöglichen die Wiederherstellung." },
      ],
    },
    erp: {
      title: "ERP für Unternehmen in Tunesien: Odoo, Dolibarr und individuell",
      name: "ERP für Unternehmen",
      lines: ["ERP"],
      lead: "Vertrieb, Einkauf, Lager, Buchhaltung und HR in einem System, gehostet auf Ihrem Server.",
      intro: "Ein ERP bündelt die Steuerung Ihres Unternehmens. AIBC installiert, konfiguriert und passt bewährte Open-Source-ERPs (Odoo, Dolibarr) auf einem dedizierten Server an, ohne Abo pro Nutzer, und schult Ihre Teams.",
      deliver: [
        { title: "Wahl des ERP", text: "Odoo, Dolibarr oder eine individuelle Lösung, je nach Größe und Prozessen." },
        { title: "Konfiguration", text: "Einrichtung von Artikeln, Kunden, Lieferanten, Lager, Rechnungen und Berechtigungen." },
        { title: "Datenübernahme", text: "Import Ihrer bestehenden Daten aus Tabellen oder Altsystemen." },
        { title: "Schulung und Betreuung", text: "Schulung der Teams, Support und Weiterentwicklung nach dem Start." },
      ],
      faq: [
        { q: "Welches ERP passt zu einem KMU?", a: "Dolibarr eignet sich für KMU, die Einfachheit suchen; Odoo deckt mehr Bedarf und Module ab. Wir beraten nach Analyse Ihrer Prozesse." },
        { q: "Fallen Lizenzen pro Nutzer an?", a: "Open-Source-Versionen auf Ihrem Server benötigen kein Abo pro Nutzer. Einzelne Module können eigene Lizenzen haben: Das prüfen wir mit Ihnen." },
        { q: "Können Sie unsere Excel-Daten übernehmen?", a: "Ja. Wir bereiten Ihre Daten (Kunden, Artikel, Lager, Historie) vor und importieren sie bei der Einführung." },
        { q: "Lässt sich das ERP mit unserem Onlineshop verbinden?", a: "Ja. Bestellungen, Lager und Rechnungen können automatisch mit Ihrem Shop synchronisiert werden." },
      ],
    },
    "boutique-en-ligne": {
      title: "Onlineshop erstellen in Tunesien",
      name: "Onlineshop",
      lines: ["Online-", "shop"],
      lead: "Ein vollständiger Onlineshop mit Zahlung, Lagerverwaltung und Marketing, auf einer Plattform, die Ihnen gehört.",
      intro: "AIBC erstellt Onlineshops für Händler und Marken in Tunesien und im Ausland: Katalog, Warenkorb, Zahlung, Versand und Bestellverfolgung. Der Shop läuft auf Ihrem eigenen Server, ohne Plattformprovision.",
      deliver: [
        { title: "Kompletter Shop", text: "Katalog, Produktseiten, Warenkorb, Online-Zahlung und Kundenkonten (WooCommerce oder individuell)." },
        { title: "Lager und Bestellungen", text: "Verfolgung von Bestellungen und Lager, bei Bedarf mit Ihrem ERP verbunden." },
        { title: "Marketing", text: "Newsletter, Besucherstatistiken und Werkzeuge zur Kundenbindung." },
        { title: "Kundensupport", text: "Chat, E-Mail und WhatsApp in einem Tool." },
      ],
      faq: [
        { q: "Welche Zahlungsarten sind möglich?", a: "Das hängt von Land und Bank ab. Wir binden die für Ihr Geschäft verfügbaren Zahlungslösungen ein, bei Bedarf auch Zahlung bei Lieferung." },
        { q: "Warum keine Standard-Shopplattform?", a: "Ein Shop auf Ihrem Server vermeidet Provisionen und Abos der Plattformen, und Ihre Kundendaten bleiben Ihr Eigentum." },
        { q: "Was kostet ein Onlineshop?", a: "Das hängt von Produktanzahl, Integrationen und Design ab. Nach einem ersten Gespräch erhalten Sie ein detailliertes Angebot." },
        { q: "Kann ich Produkte selbst einpflegen?", a: "Ja. Sie verwalten Produkte, Preise und Aktionen in einem einfachen Backoffice, und wir schulen Ihr Team." },
      ],
    },
    "transformation-digitale": {
      title: "Partner für digitale Transformation in Tunesien",
      name: "Digitale Transformation",
      lines: ["Digitale", "Transformation"],
      lead: "Ein Partner, der Ihre Tools modernisiert, Prozesse automatisiert und Ihre Daten nutzbar macht, Schritt für Schritt.",
      intro: "AIBC begleitet Unternehmen in Tunesien und international bei der digitalen Transformation: Audit, Toolauswahl, Entwicklung, Cloud, KI und Automatisierung. Wir gehen in messbaren Schritten vor und bleiben auch nach dem Go-live verantwortlich.",
      deliver: [
        { title: "Audit und Roadmap", text: "Eine Bestandsaufnahme Ihrer Tools und Prozesse mit bewerteten Prioritäten." },
        { title: "Tools und Anwendungen", text: "Websites, Apps, ERP, CRM und Automatisierungen passend zu Ihrem Geschäft." },
        { title: "Cloud und Sicherheit", text: "Eine sichere Infrastruktur für Ihre Daten und Dienste." },
        { title: "KI und Daten", text: "Dashboards, KI-Assistenten und intelligente Automatisierung." },
      ],
      faq: [
        { q: "Womit beginnt eine digitale Transformation?", a: "Mit einem Audit Ihrer aktuellen Prozesse und Tools, um schnelle Erfolge und prioritäre Projekte zu finden." },
        { q: "Müssen wir alles auf einmal ändern?", a: "Nein. Wir gehen schrittweise vor, beginnend mit dem größten Nutzen, ohne Ihr Geschäft zu unterbrechen." },
        { q: "Arbeiten Sie mit KMU?", a: "Ja. Wir passen Lösungen an Größe und Budget jedes Unternehmens an, vom KMU bis zum Konzern." },
        { q: "Wie läuft das erste Gespräch ab?", a: "Sie stellen Ihr Geschäft und Ihre Ziele vor; gemeinsam finden wir einen sinnvollen ersten Schritt, unverbindlich." },
      ],
    },
  },
}
