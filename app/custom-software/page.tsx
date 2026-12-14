import type { Metadata } from "next"
import {
  Block,
  Button,
  List,
  Media,
  PageHero,
  Rail,
  Section,
  SectionHeading,
  Shell,
  Steps,
  StickyHeading,
} from "@/components/landing/kit"

export const metadata: Metadata = {
  title: "Solutions Web & Cloud Sur Mesure",
  description:
    "Développement web, applications mobiles et logiciels de gestion sur mesure : des plateformes performantes, accessibles et évolutives.",
}

export default function CustomSoftware() {
  return (
    <Shell footer={{ thanks: "Parlez à un expert aujourd'hui." }}>
      <PageHero
        lines={["Web &", "Cloud"]}
        eyebrow="Sur mesure"
        lead="Solutions Web & Cloud Sur Mesure"
        description="Conception et déploiement de plateformes performantes, accessibles et évolutives pour propulser votre business vers de nouveaux sommets."
        actions={[
          { label: "Démarrer un projet", href: "/consultation" },
          { label: "Nos domaines d'expertise", href: "#expertise" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text="Performance & Impact" glyph="🔷" />
        <div className="o-container">
          <Block
            label="Performance & Impact"
            title="Nos solutions ne sont pas seulement esthétiques, elles sont construites pour performer."
            paragraphs={[
              "Nous suivons des métriques rigoureuses pour garantir que votre investissement génère une valeur réelle.",
              "Des critères définis ensemble : temps de traitement, qualité des données, adoption ou réduction des tâches répétitives.",
            ]}
          />
          <div className="u-margin-top-lg">
            <List
              items={[
                { title: "Objectif métier", description: "Quel résultat doit changer pour vos équipes ou vos clients ?" },
                { title: "Usage réel", description: "Qui utilisera l'outil, sur quel appareil et dans quel contexte ?" },
                { title: "Critères d'acceptation", description: "Comment vérifier ensemble que la solution répond au besoin ?" },
                { title: "Suite du projet", description: "Qui maintiendra la solution et comment pourra-t-elle évoluer ?" },
              ]}
            />
          </div>
          <div className="u-margin-top-lg">
            <Media
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85"
              alt="Équipe de développement travaillant sur une application"
              ratio="16 / 7"
            />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-bottom-2xl" id="expertise">
        <SectionHeading title={["Nos", "domaines"]} left={<>Web · Mobile</>} right={<>Gestion</>} />
        <Steps
          items={[
            { title: "Développement Web", text: "Sites vitrines, e-commerce et applications web complexes (React, Next.js, Node.js)." },
            { title: "Applications Mobiles", text: "Solutions natives et hybrides pour iOS et Android (React Native, Flutter)." },
            { title: "Logiciels de Gestion", text: "ERP, CRM et outils métier sur mesure pour automatiser vos workflows." },
          ]}
        />
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-xl">
        <Block
          label="Conçu pour durer"
          title="Les détails qui font la différence après la livraison"
          paragraphs={[
            "Un outil métier doit fonctionner avec vos données et vos systèmes existants, mais aussi rester simple à faire évoluer. Nous rendons visibles les choix d'architecture et les points de dépendance avant qu'ils ne deviennent des contraintes pour vos équipes.",
          ]}
        />
        <div className="u-margin-top-lg">
          <Steps
            numbered={false}
            items={[
              { title: "Intégrations", text: "Connecteurs et échanges maîtrisés avec vos outils, API et sources de données." },
              { title: "Sécurité", text: "Accès selon les rôles, protection des données et décisions documentées." },
              { title: "Expérience", text: "Parcours adaptés aux usages terrain, aux appareils et aux besoins d'accessibilité." },
              { title: "Maintenabilité", text: "Documentation, tests et transfert de connaissances pensés pour la suite." },
            ]}
          />
        </div>
      </Section>

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <StickyHeading title="Processus" description="Comment obtenir votre solution ? Quatre étapes, de la première discussion au support." />
        <div className="o-container u-margin-top-sm">
          <Steps
            items={[
              { title: "Consultation Initiale", text: "Nous discutons de vos besoins, de vos défis et de vos objectifs business." },
              { title: "Proposition & Devis", text: "Une proposition détaillée avec architecture, budget et calendrier prévisionnel." },
              { title: "Cycle de Développement Agile", text: "Développement itératif avec des démonstrations régulières et feedback client." },
              { title: "Déploiement & Support", text: "Mise en ligne, formation des équipes et support technique continu." },
            ]}
          />
          <div className="u-margin-top-lg">
            <Button label="Parlez à un expert aujourd'hui" href="/consultation" />
          </div>
        </div>
      </section>
    </Shell>
  )
}
