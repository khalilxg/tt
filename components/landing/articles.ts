// Blog articles. Same slugs in every language. The blog cards (i18n `blog.posts` / `blog.featured`)
// link here: featured -> articles[0], posts[i] -> articles[i + 1].
import type { Lang } from "./i18n/paths"

export type ArticleText = {
  title: string
  category: string
  lead: string
  sections: { h: string; p: string[] }[]
}

export const articleMeta = [
  {
    slug: "ia-generative-cloud-prive",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80",
    date: "2025-05-20",
    minutes: 7,
  },
  { slug: "ia-surveillance-perimetrique", image: "/cvv.png", date: "2025-05-15", minutes: 8 },
  { slug: "cloud-prive-banques", image: "/cloud.png", date: "2025-05-10", minutes: 12 },
  { slug: "automatisation-processus-rh", image: "/rhh.jpg", date: "2025-05-02", minutes: 6 },
] as const

export type ArticleSlug = (typeof articleMeta)[number]["slug"]

export const articles: Record<Lang, Record<ArticleSlug, ArticleText>> = {
  fr: {
    "ia-generative-cloud-prive": {
      title: "La révolution de l'IA générative dans le cloud privé",
      category: "IA générative · Cloud privé",
      lead: "Un assistant génératif peut faire gagner un temps considérable à vos équipes. Hébergé dans un environnement que vous contrôlez, il le fait sans exposer vos documents. Voici comment l'évaluer sérieusement.",
      sections: [
        {
          h: "Partir d'un cas d'usage précis",
          p: [
            "Les projets qui réussissent commencent par une tâche concrète : retrouver une clause dans des contrats, répondre aux questions fréquentes du support, résumer des rapports. Plus la tâche est précise, plus il est facile de mesurer si l'assistant aide réellement.",
            "Définissez dès le départ qui l'utilisera, sur quels documents, et ce qu'est une « bonne réponse » pour vos équipes.",
          ],
        },
        {
          h: "Pourquoi le cloud privé",
          p: [
            "Avec des modèles hébergés sur votre propre serveur, les données ne quittent pas votre infrastructure. Vous choisissez qui accède à quoi, combien de temps les échanges sont conservés et où se trouvent les sauvegardes.",
            "C'est souvent la condition pour utiliser l'IA sur des documents internes, juridiques ou clients.",
          ],
        },
        {
          h: "Qualité des sources et validation humaine",
          p: [
            "Un assistant n'est fiable que si ses sources le sont. Il faut des documents à jour, des réponses qui citent leurs sources et une règle claire : quand le système hésite, il le dit et passe la main à une personne.",
          ],
        },
        {
          h: "Un pilote court et mesurable",
          p: [
            "Testez sur un périmètre limité pendant quelques semaines, avec des questions réelles et des critères simples : précision, temps gagné, satisfaction des utilisateurs. Vous déciderez ensuite d'élargir, d'ajuster ou d'arrêter, sur la base de faits.",
          ],
        },
      ],
    },
    "ia-surveillance-perimetrique": {
      title: "L'impact de l'IA sur la surveillance périmétrique en 2025",
      category: "IA & Sécurité",
      lead: "La vision par ordinateur aide à repérer des événements inhabituels sur de grands sites. Sa qualité dépend pourtant moins de l'algorithme que du contexte, des caméras et de la manière dont les alertes sont traitées.",
      sections: [
        {
          h: "Ce que l'IA apporte vraiment",
          p: [
            "Les équipes de sécurité ne peuvent pas regarder des dizaines d'écrans en continu. La vision par ordinateur trie les images et signale ce qui mérite une attention : une présence dans une zone interdite, un véhicule à l'arrêt, un mouvement à une heure inhabituelle.",
          ],
        },
        {
          h: "Les conditions de prise de vue d'abord",
          p: [
            "Éclairage de nuit, pluie, contre-jour, végétation qui bouge : ces conditions font la différence entre un système utile et un système qui sonne sans arrêt. Un audit des caméras et des zones à couvrir vient avant le choix d'un modèle.",
          ],
        },
        {
          h: "Moins d'alertes, mais les bonnes",
          p: [
            "Le vrai indicateur n'est pas le nombre de détections, mais la part d'alertes pertinentes. Il faut définir les événements prioritaires, régler la sensibilité par zone et prévoir qui reçoit l'alerte, sous quel délai et avec quelle procédure.",
          ],
        },
        {
          h: "Respect des personnes et des règles",
          p: [
            "Les images sont des données sensibles. Leur durée de conservation, les accès et l'usage éventuel de la reconnaissance faciale doivent être encadrés et conformes à la réglementation applicable avant tout déploiement.",
          ],
        },
      ],
    },
    "cloud-prive-banques": {
      title: "Pourquoi le Cloud Privé devient un standard pour les banques",
      category: "Cloud",
      lead: "Souveraineté, continuité et maîtrise des accès sont au cœur des exigences bancaires. Le cloud privé y répond bien, mais le bon choix d'architecture dépend d'une analyse plus large.",
      sections: [
        {
          h: "Des exigences fortes",
          p: [
            "Les établissements financiers manipulent des données sensibles et doivent prouver leur capacité à poursuivre l'activité en cas d'incident. Ils doivent aussi savoir précisément où sont leurs données et qui peut y accéder.",
          ],
        },
        {
          h: "Ce que le cloud privé apporte",
          p: [
            "Une infrastructure dédiée, hébergée localement, offre un contrôle complet : isolation des ressources, chiffrement, journalisation des accès, sauvegardes maîtrisées. Les audits sont plus simples, car tout est documenté au même endroit.",
          ],
        },
        {
          h: "Une grille de lecture pour décider",
          p: [
            "Comparez les options selon cinq critères : sensibilité des données, exigences réglementaires, objectifs de reprise après incident, coûts sur plusieurs années et réversibilité. Le résultat est souvent hybride : le cœur sensible en privé, certains services moins critiques ailleurs.",
          ],
        },
        {
          h: "Réussir la transition",
          p: [
            "Une migration réussie se fait par étapes : cartographie des applications et des dépendances, tests de restauration, coexistence temporaire avec l'existant, puis bascule des services prioritaires. Chaque étape est validée avant la suivante.",
          ],
        },
      ],
    },
    "automatisation-processus-rh": {
      title: "Automatisation des processus RH : Un gain de productivité mesurable",
      category: "Automatisation",
      lead: "L'automatisation RH fonctionne lorsqu'elle supprime les tâches répétitives sans compliquer les exceptions. Voici comment choisir le bon processus et mesurer les résultats.",
      sections: [
        {
          h: "Choisir le bon processus",
          p: [
            "Les meilleurs candidats sont fréquents, répétitifs et bien définis : demandes de congés, arrivée d'un nouveau collaborateur, collecte de documents, attestations. Évitez de commencer par un processus rare ou plein d'exceptions.",
          ],
        },
        {
          h: "Mesurer avant d'automatiser",
          p: [
            "Notez le temps passé, le nombre d'étapes manuelles et les erreurs actuelles. Sans point de départ, impossible de prouver le gain. Ces mesures servent aussi à convaincre les équipes et la direction.",
          ],
        },
        {
          h: "Garder la main sur les exceptions",
          p: [
            "Un workflow automatisé doit prévoir les cas particuliers : une validation manquante, un document incomplet, une situation inhabituelle. Dans ces cas, la demande revient à une personne, avec tout le contexte nécessaire.",
          ],
        },
        {
          h: "Des outils ouverts et hébergés chez vous",
          p: [
            "Des outils open source comme n8n pour les workflows ou OrangeHRM pour la gestion RH s'installent sur votre serveur. Les données des collaborateurs restent chez vous, sans abonnement par utilisateur.",
          ],
        },
      ],
    },
  },
  en: {
    "ia-generative-cloud-prive": {
      title: "The generative AI revolution in the private cloud",
      category: "Generative AI · Private cloud",
      lead: "A generative assistant can save your teams a great deal of time. Hosted in an environment you control, it does so without exposing your documents. Here is how to evaluate it seriously.",
      sections: [
        {
          h: "Start from a precise use case",
          p: [
            "Successful projects start with a concrete task: finding a clause in contracts, answering frequent support questions, summarising reports. The more precise the task, the easier it is to measure whether the assistant really helps.",
            "Define from the start who will use it, on which documents, and what a “good answer” means for your teams.",
          ],
        },
        {
          h: "Why a private cloud",
          p: [
            "With models hosted on your own server, data never leaves your infrastructure. You decide who accesses what, how long conversations are kept and where backups live.",
            "This is often the condition for using AI on internal, legal or customer documents.",
          ],
        },
        {
          h: "Source quality and human review",
          p: [
            "An assistant is only as reliable as its sources. You need up-to-date documents, answers that cite their sources and a clear rule: when the system is unsure, it says so and hands over to a person.",
          ],
        },
        {
          h: "A short, measurable pilot",
          p: [
            "Test on a limited scope for a few weeks, with real questions and simple criteria: accuracy, time saved, user satisfaction. Then decide to expand, adjust or stop, based on facts.",
          ],
        },
      ],
    },
    "ia-surveillance-perimetrique": {
      title: "The impact of AI on perimeter surveillance in 2025",
      category: "AI & Security",
      lead: "Computer vision helps spot unusual events across large sites. Yet its quality depends less on the algorithm than on the context, the cameras and how alerts are handled.",
      sections: [
        {
          h: "What AI really adds",
          p: [
            "Security teams cannot watch dozens of screens continuously. Computer vision sorts the footage and flags what deserves attention: someone in a restricted zone, a stopped vehicle, movement at an unusual hour.",
          ],
        },
        {
          h: "Camera conditions come first",
          p: [
            "Night lighting, rain, backlight, moving vegetation: these conditions make the difference between a useful system and one that alarms constantly. A review of cameras and zones comes before choosing a model.",
          ],
        },
        {
          h: "Fewer alerts, but the right ones",
          p: [
            "The real indicator is not the number of detections but the share of relevant alerts. Define priority events, tune sensitivity per zone and plan who receives the alert, how fast and with which procedure.",
          ],
        },
        {
          h: "Respect for people and rules",
          p: [
            "Footage is sensitive data. Retention periods, access and any use of facial recognition must be governed and comply with applicable regulations before deployment.",
          ],
        },
      ],
    },
    "cloud-prive-banques": {
      title: "Why private cloud is becoming a standard for banks",
      category: "Cloud",
      lead: "Sovereignty, continuity and access control are at the heart of banking requirements. Private cloud answers them well, but the right architecture depends on a broader analysis.",
      sections: [
        {
          h: "Demanding requirements",
          p: [
            "Financial institutions handle sensitive data and must prove they can keep operating during an incident. They also need to know exactly where their data is and who can access it.",
          ],
        },
        {
          h: "What private cloud brings",
          p: [
            "Dedicated, locally hosted infrastructure offers full control: resource isolation, encryption, access logging and managed backups. Audits are simpler because everything is documented in one place.",
          ],
        },
        {
          h: "A framework for deciding",
          p: [
            "Compare options on five criteria: data sensitivity, regulatory requirements, recovery objectives, multi-year costs and reversibility. The result is often hybrid: the sensitive core in private, some less critical services elsewhere.",
          ],
        },
        {
          h: "Making the transition work",
          p: [
            "A successful migration happens in stages: mapping applications and dependencies, restore tests, temporary coexistence with existing systems, then switching priority services. Each stage is validated before the next.",
          ],
        },
      ],
    },
    "automatisation-processus-rh": {
      title: "HR process automation: a measurable productivity gain",
      category: "Automation",
      lead: "HR automation works when it removes repetitive tasks without making exceptions harder. Here is how to pick the right process and measure the results.",
      sections: [
        {
          h: "Choose the right process",
          p: [
            "The best candidates are frequent, repetitive and well defined: leave requests, onboarding a new employee, collecting documents, certificates. Avoid starting with a rare process full of exceptions.",
          ],
        },
        {
          h: "Measure before you automate",
          p: [
            "Record the time spent, the number of manual steps and current errors. Without a baseline, you cannot prove the gain. These figures also help convince teams and management.",
          ],
        },
        {
          h: "Stay in control of exceptions",
          p: [
            "An automated workflow must handle special cases: a missing approval, an incomplete document, an unusual situation. In those cases the request goes back to a person, with all the context needed.",
          ],
        },
        {
          h: "Open tools, hosted by you",
          p: [
            "Open-source tools such as n8n for workflows or OrangeHRM for HR management install on your server. Employee data stays with you, with no per-user subscription.",
          ],
        },
      ],
    },
  },
  de: {
    "ia-generative-cloud-prive": {
      title: "Die Revolution der generativen KI in der Private Cloud",
      category: "Generative KI · Private Cloud",
      lead: "Ein generativer Assistent kann Ihren Teams viel Zeit sparen. In einer Umgebung gehostet, die Sie kontrollieren, geschieht das, ohne Ihre Dokumente preiszugeben. So bewerten Sie ihn fundiert.",
      sections: [
        {
          h: "Mit einem konkreten Anwendungsfall beginnen",
          p: [
            "Erfolgreiche Projekte beginnen mit einer konkreten Aufgabe: eine Klausel in Verträgen finden, häufige Supportfragen beantworten, Berichte zusammenfassen. Je genauer die Aufgabe, desto leichter lässt sich messen, ob der Assistent wirklich hilft.",
            "Legen Sie von Anfang an fest, wer ihn nutzt, mit welchen Dokumenten und was eine „gute Antwort“ für Ihre Teams bedeutet.",
          ],
        },
        {
          h: "Warum eine Private Cloud",
          p: [
            "Mit Modellen auf Ihrem eigenen Server verlassen die Daten Ihre Infrastruktur nicht. Sie entscheiden, wer worauf zugreift, wie lange Gespräche gespeichert werden und wo die Backups liegen.",
            "Das ist oft die Voraussetzung, um KI mit internen, rechtlichen oder Kundendokumenten zu nutzen.",
          ],
        },
        {
          h: "Quellenqualität und menschliche Prüfung",
          p: [
            "Ein Assistent ist nur so verlässlich wie seine Quellen. Nötig sind aktuelle Dokumente, Antworten mit Quellenangaben und eine klare Regel: Ist das System unsicher, sagt es das und übergibt an einen Menschen.",
          ],
        },
        {
          h: "Ein kurzes, messbares Pilotprojekt",
          p: [
            "Testen Sie einige Wochen lang in begrenztem Umfang, mit echten Fragen und einfachen Kriterien: Genauigkeit, Zeitersparnis, Zufriedenheit. Entscheiden Sie dann auf Basis von Fakten, ob Sie ausweiten, anpassen oder stoppen.",
          ],
        },
      ],
    },
    "ia-surveillance-perimetrique": {
      title: "Der Einfluss von KI auf die Perimeterüberwachung im Jahr 2025",
      category: "KI & Sicherheit",
      lead: "Computer Vision hilft, auf großen Geländen ungewöhnliche Ereignisse zu erkennen. Ihre Qualität hängt jedoch weniger vom Algorithmus ab als vom Kontext, den Kameras und dem Umgang mit Alarmen.",
      sections: [
        {
          h: "Was KI wirklich leistet",
          p: [
            "Sicherheitsteams können nicht dauerhaft Dutzende Bildschirme beobachten. Computer Vision sortiert die Bilder und meldet, was Aufmerksamkeit verdient: eine Person im Sperrbereich, ein stehendes Fahrzeug, Bewegung zu ungewöhnlicher Zeit.",
          ],
        },
        {
          h: "Zuerst die Aufnahmebedingungen",
          p: [
            "Nachtbeleuchtung, Regen, Gegenlicht, bewegte Vegetation: Diese Bedingungen entscheiden, ob ein System nützlich ist oder ständig Alarm schlägt. Eine Prüfung der Kameras und Zonen kommt vor der Modellwahl.",
          ],
        },
        {
          h: "Weniger Alarme, aber die richtigen",
          p: [
            "Der eigentliche Maßstab ist nicht die Zahl der Erkennungen, sondern der Anteil relevanter Alarme. Legen Sie prioritäre Ereignisse fest, stellen Sie die Empfindlichkeit pro Zone ein und regeln Sie, wer den Alarm erhält, wie schnell und nach welchem Verfahren.",
          ],
        },
        {
          h: "Respekt vor Menschen und Regeln",
          p: [
            "Videobilder sind sensible Daten. Speicherdauer, Zugriffe und eine etwaige Gesichtserkennung müssen vor jeder Einführung geregelt und rechtskonform sein.",
          ],
        },
      ],
    },
    "cloud-prive-banques": {
      title: "Warum die Private Cloud für Banken zum Standard wird",
      category: "Cloud",
      lead: "Souveränität, Kontinuität und Zugriffskontrolle stehen im Zentrum der Anforderungen von Banken. Die Private Cloud erfüllt sie gut, doch die richtige Architektur erfordert eine breitere Analyse.",
      sections: [
        {
          h: "Hohe Anforderungen",
          p: [
            "Finanzinstitute verarbeiten sensible Daten und müssen nachweisen, dass sie bei Störungen weiterarbeiten können. Zudem müssen sie genau wissen, wo ihre Daten liegen und wer darauf zugreifen kann.",
          ],
        },
        {
          h: "Was die Private Cloud bietet",
          p: [
            "Eine dedizierte, lokal gehostete Infrastruktur bietet volle Kontrolle: Isolation der Ressourcen, Verschlüsselung, Protokollierung der Zugriffe und verwaltete Backups. Audits werden einfacher, weil alles an einem Ort dokumentiert ist.",
          ],
        },
        {
          h: "Ein Raster für die Entscheidung",
          p: [
            "Vergleichen Sie die Optionen nach fünf Kriterien: Sensibilität der Daten, regulatorische Anforderungen, Wiederanlaufziele, Kosten über mehrere Jahre und Reversibilität. Das Ergebnis ist oft hybrid: der sensible Kern privat, weniger kritische Dienste anderswo.",
          ],
        },
        {
          h: "Den Übergang meistern",
          p: [
            "Eine erfolgreiche Migration erfolgt schrittweise: Anwendungen und Abhängigkeiten erfassen, Wiederherstellung testen, vorübergehend parallel zum Bestand betreiben, dann die wichtigsten Dienste umstellen. Jeder Schritt wird vor dem nächsten abgenommen.",
          ],
        },
      ],
    },
    "automatisation-processus-rh": {
      title: "Automatisierung von HR-Prozessen: ein messbarer Produktivitätsgewinn",
      category: "Automatisierung",
      lead: "HR-Automatisierung funktioniert, wenn sie Routineaufgaben abnimmt, ohne Ausnahmen zu erschweren. So wählen Sie den richtigen Prozess und messen die Ergebnisse.",
      sections: [
        {
          h: "Den richtigen Prozess wählen",
          p: [
            "Die besten Kandidaten sind häufig, wiederkehrend und klar definiert: Urlaubsanträge, das Onboarding neuer Mitarbeitender, das Einsammeln von Dokumenten, Bescheinigungen. Beginnen Sie nicht mit einem seltenen Prozess voller Ausnahmen.",
          ],
        },
        {
          h: "Vor dem Automatisieren messen",
          p: [
            "Erfassen Sie Zeitaufwand, Anzahl manueller Schritte und aktuelle Fehler. Ohne Ausgangswert lässt sich der Gewinn nicht belegen. Diese Zahlen helfen auch, Teams und Geschäftsführung zu überzeugen.",
          ],
        },
        {
          h: "Die Kontrolle über Ausnahmen behalten",
          p: [
            "Ein automatisierter Workflow muss Sonderfälle vorsehen: eine fehlende Freigabe, ein unvollständiges Dokument, eine ungewöhnliche Situation. Dann geht der Vorgang mit allem nötigen Kontext an einen Menschen zurück.",
          ],
        },
        {
          h: "Offene Tools, bei Ihnen gehostet",
          p: [
            "Open-Source-Tools wie n8n für Workflows oder OrangeHRM für die Personalverwaltung laufen auf Ihrem Server. Die Mitarbeiterdaten bleiben bei Ihnen, ohne Abo pro Nutzer.",
          ],
        },
      ],
    },
  },
}
