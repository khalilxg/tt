import type { Metadata } from "next"
import { Block, Button, Chips, Media, PageHero, Rail, Section, Shell, ToolHead } from "@/components/landing/kit"

export const metadata: Metadata = {
  title: "Études de cas",
  description:
    "Scénarios illustratifs de transformation numérique : migration cloud, vision par ordinateur, chaîne logistique.",
}

const caseStudies = [
  {
    title: "Préparer une migration cloud pour les services financiers",
    client: "Scénario illustratif : services financiers",
    challenge:
      "Des applications historiques et des données sensibles rendent les décisions d'hébergement, de reprise et de contrôle des accès particulièrement importantes.",
    result:
      "Définir une architecture cible, documenter les dépendances et convenir d'indicateurs de validation avant de planifier la migration.",
    image: "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=1400&q=80",
    tags: ["Cloud Privé", "Finance", "Souveraineté"],
  },
  {
    title: "Étudier la vision par ordinateur sur un site industriel",
    client: "Scénario illustratif : site industriel",
    challenge:
      "Les équipes doivent repérer des événements prioritaires dans des zones étendues sans être submergées par des alertes peu pertinentes.",
    result:
      "Valider les conditions de captation, tester des événements représentatifs et définir le traitement humain des alertes avant un déploiement élargi.",
    image: "https://images.unsplash.com/photo-1557853197-aefb550b6fdc?auto=format&fit=crop&w=1400&q=80",
    tags: ["AI", "Computer Vision", "Sécurité"],
  },
  {
    title: "Améliorer la visibilité d'une chaîne logistique",
    client: "Scénario illustratif : distribution",
    challenge: "Les mises à jour manuelles, les outils dispersés et les écarts de stock compliquent le suivi des opérations.",
    result:
      "Cartographier les flux d'information, automatiser les échanges répétitifs et mesurer la qualité des données avec les équipes opérationnelles.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
    tags: ["Web & Cloud", "Logistique", "Automation"],
  },
]

export default function CaseStudies() {
  return (
    <Shell footer={{ thanks: "Un projet similaire ? Échangeons." }}>
      <PageHero
        lines={["Études", "de cas"]}
        eyebrow="Scénarios illustratifs"
        lead="Scénarios de transformation"
        description="Ces scénarios illustratifs présentent des enjeux fréquents en transformation numérique. Ils ne constituent pas des références client ni des résultats mesurés : chaque mission est cadrée selon son contexte, ses contraintes et ses propres indicateurs de réussite."
        actions={[{ label: "Échanger sur votre projet", href: "/consultation" }]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text="Scénarios de transformation" glyph="🔷" />
        <div className="o-container">
          {caseStudies.map((study, i) => (
            <article className={`c-feature ${i % 2 ? "-reverse" : ""}`} key={study.title}>
              <ToolHead index={String(i + 1).padStart(2, "0")} label={study.client} description={study.tags.join(" · ")} title={study.title} />
              <div className="c-feature_grid">
                <Media src={study.image} alt={study.title} caption={study.client} />
                <div className="c-feature_side">
                  <Chips items={study.tags} />
                  <dl className="c-pair c-text -body-regular">
                    <div>
                      <dt>Le Défi</dt>
                      <dd>{study.challenge}</dd>
                    </div>
                    <div>
                      <dt>Une cible de travail</dt>
                      <dd>{study.result}</dd>
                    </div>
                  </dl>
                  <Button label="Obtenir des résultats similaires" href="/consultation" stroke />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block
          label="Au-delà de la technologie"
          title="Les résultats commencent par les bonnes questions"
          theme="black"
          paragraphs={[
            "Une architecture performante n'a de valeur que si elle répond à une contrainte opérationnelle claire. Avant de recommander une solution, nous cherchons à comprendre les utilisateurs concernés, les systèmes à connecter, les exigences de sécurité et le coût du statu quo.",
            "Pour évaluer un projet similaire au vôtre, nous pouvons commencer par un échange de cadrage : périmètre, dépendances, risques, options possibles et critères de réussite. Vous repartez avec une lecture plus structurée des prochaines décisions, même si le projet n'est pas encore défini dans tous ses détails.",
          ]}
        >
          <Button label="Échanger sur votre projet" href="/consultation" />
        </Block>
      </Section>
    </Shell>
  )
}
