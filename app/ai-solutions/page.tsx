import type { Metadata } from "next"
import {
  Block,
  Button,
  Lines,
  Media,
  PageHero,
  Rail,
  Section,
  SectionHeading,
  Shell,
  Steps,
  ToolHead,
} from "@/components/landing/kit"

export const metadata: Metadata = {
  title: "IA & Data",
  description:
    "AIBC déploie des solutions d'IA de bout en bout : vision par ordinateur, chatbots et analyse prédictive, de la stratégie à l'implémentation.",
}

const solutions = [
  {
    title: "Surveillance Intelligente par Vision par Ordinateur",
    label: "Vision par ordinateur",
    description: "Systèmes de surveillance de pointe utilisant le Deep Learning pour la détection en temps réel.",
    image:
      "https://images.prismic.io/codiste-website/658bc1f0531ac2845a26f11d_InnovationsinReal-TimeObjectDetectionSystems.webp?auto=format,compress",
    features: [
      "Détection d'intrusion périmétrique",
      "Reconnaissance faciale sécurisée",
      "Analyse comportementale",
      "Alerte automatique en temps réel",
    ],
  },
  {
    title: "Chatbots de Nouvelle Génération",
    label: "Agents conversationnels",
    description: "Agents conversationnels intelligents pour l'assistance client et la surveillance opérationnelle.",
    image: "https://alhena.ai/blog/content/images/size/w1200/2025/05/Cover-Image.jpg",
    features: ["Assistance 24/7 multilingue", "Intégration CRM & ERP", "Apprentissage continu"],
  },
  {
    title: "Analyse Prédictive & Data Stratégique",
    label: "Data & prédiction",
    description: "Transformez vos données brutes en insights actionnables pour devancer la concurrence.",
    image: "https://www.geeky-gadgets.com/wp-content/uploads/2024/07/NEW-Excel-Formulas-2024.webp",
    features: ["Prévision des ventes", "Optimisation des stocks", "Segmentation client avancée", "Maintenance prédictive"],
  },
]

export default function AISolutions() {
  return (
    <Shell footer={{ thanks: "Un cas d'usage en tête ? Parlons-en." }}>
      <PageHero
        lines={["IA &", "Data"]}
        eyebrow="AI & Data Solutions"
        lead="L'Intelligence Artificielle au Service de votre Performance"
        description="AIBC déploie des solutions d'IA de bout en bout, de la stratégie à l'implémentation, pour automatiser vos processus et sécuriser vos actifs."
        actions={[
          { label: "Démarrer un projet", href: "/consultation" },
          { label: "Voir nos solutions", href: "#solutions" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="solutions">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text="Intelligence artificielle" glyph="🔷" />
        <div className="o-container">
          {solutions.map((s, i) => (
            <article className={`c-feature ${i % 2 ? "-reverse" : ""}`} key={s.title}>
              <ToolHead index={String(i + 1).padStart(2, "0")} label={s.label} description={s.description} title={s.title} />
              <div className="c-feature_grid">
                <Media src={s.image} alt={s.title} />
                <div className="c-feature_side">
                  <Lines items={s.features} />
                  <Button label="En savoir plus" href="/consultation" stroke />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Section theme="black" className="u-padding-bottom-2xl">
        <SectionHeading title={["Notre", "approche"]} left={<>End-to-End</>} right={<>Méthodologie</>} />
        <Block label="End-to-End" title="Une méthodologie rigoureuse pour garantir le succès de votre transformation IA." theme="black" />
        <div className="u-margin-top-lg">
          <Steps
            items={[
              { title: "Audit & Stratégie", text: "Évaluation de vos données et définition des objectifs business." },
              { title: "POC & Design", text: "Création d'une preuve de concept et conception de l'architecture." },
              { title: "Développement", text: "Entraînement des modèles et intégration logicielle." },
              { title: "Déploiement", text: "Mise en production sécurisée et maintenance continue." },
            ]}
          />
        </div>
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block
          label="Concevoir pour l'usage réel"
          title="Un cas d'usage clair avant de choisir un modèle"
          paragraphs={[
            "Nous partons d'une tâche concrète : retrouver une information, qualifier une demande, détecter un événement ou anticiper une variation. Nous vérifions ensuite la qualité et la disponibilité des données, les intégrations nécessaires et le niveau de contrôle attendu par vos équipes.",
            "Cette étape évite de lancer un projet trop vaste ou de mettre en production un outil qui ne répond pas aux contraintes du terrain. Un prototype limité permet de tester l'utilité, la précision et les cas d'échec avant tout déploiement à plus grande échelle.",
          ]}
        >
          <Media
            src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1600&q=85"
            alt="Écran de développement et d'analyse de données"
            ratio="16 / 7"
            caption="Une IA utile s'intègre dans le travail existant et s'évalue dans la durée."
          />
        </Block>
      </Section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block
          label="Confiance et maîtrise"
          title="L'IA doit rester explicable, contrôlable et utile"
          paragraphs={[
            "Les données sensibles, les réponses incertaines et les erreurs possibles doivent être traitées dès la conception. Nous définissons avec vous les limites du système et le rôle de validation humaine adapté au niveau de risque.",
          ]}
          theme="black"
        />
        <div className="u-margin-top-lg">
          <Steps
            numbered={false}
            items={[
              { title: "Données maîtrisées", text: "Clarifier quelles données peuvent être utilisées, où elles sont hébergées, qui y accède et combien de temps elles sont conservées." },
              { title: "Réponses vérifiables", text: "Mettre en place des sources de référence, des tests représentatifs et des mécanismes d'escalade lorsque le système est incertain." },
              { title: "Suivi après lancement", text: "Observer la qualité dans le temps, recueillir les retours métier et réévaluer le système lorsque les données ou les besoins changent." },
            ]}
          />
        </div>
      </Section>
    </Shell>
  )
}
