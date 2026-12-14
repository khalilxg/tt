import type { Metadata } from "next"
import { Block, Button, Media, PageHero, Rail, Section, Shell, ToolHead } from "@/components/landing/kit"

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Expertise, tendances et retours d'expérience sur la transformation digitale sécurisée.",
}

const blogPosts = [
  {
    title: "L'impact de l'IA sur la surveillance périmétrique en 2025",
    excerpt:
      "La vision par ordinateur peut aider à repérer des événements inhabituels, mais la qualité dépend du contexte, des conditions de prise de vue et de la façon dont les alertes sont traitées. Voici les questions à cadrer avant un pilote.",
    image: "/cvv.png",
    date: "15 Mai 2025",
    readTime: "8 min",
    category: "AI & Security",
  },
  {
    title: "Pourquoi le Cloud Privé devient un standard pour les banques",
    excerpt:
      "Souveraineté, continuité et maîtrise des accès sont des critères importants, mais ils ne suffisent pas à eux seuls à choisir une architecture. Cet article propose une grille de lecture pour comparer les options.",
    image: "/cloud.png",
    date: "10 Mai 2025",
    readTime: "12 min",
    category: "Cloud",
  },
  {
    title: "Automatisation des processus RH : Un gain de productivité mesurable",
    excerpt:
      "L'automatisation RH fonctionne mieux lorsqu'elle retire des tâches répétitives sans rendre les exceptions plus difficiles à gérer. Nous détaillons les étapes pour repérer un processus adapté et mesurer son évolution.",
    image: "/rhh.jpg",
    date: "02 Mai 2025",
    readTime: "6 min",
    category: "Automation",
  },
]

export default function Blog() {
  return (
    <Shell footer={{ thanks: "Une question pour votre organisation ? Écrivez-nous." }}>
      <PageHero
        lines={["Blog &", "Insights"]}
        eyebrow="Articles"
        description="Expertise, tendances et retours d'expérience sur la transformation digitale sécurisée."
        actions={[{ label: "Lire les articles", href: "#articles" }]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="articles">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text="Blog & Insights" glyph="🔷" />
        <div className="o-container">
          <article className="c-feature">
            <ToolHead
              index="À la une"
              label="IA générative · Cloud privé"
              description="Cas d'usage, qualité des sources, droits d'accès, validation humaine et critères d'un pilote utile."
              title="La révolution de l'IA générative dans le cloud privé"
            />
            <div className="c-feature_grid">
              <Media
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80"
                alt="Réseau de données autour de la Terre"
              />
              <div className="c-feature_side">
                <p className="c-text -body-medium">
                  Comment évaluer un assistant génératif hébergé dans un environnement contrôlé : cas d&apos;usage, qualité
                  des sources, droits d&apos;accès, validation humaine et critères d&apos;un pilote utile.
                </p>
                <Button label="En parler avec nous" href="/consultation" stroke />
              </div>
            </div>
          </article>

          <div className="c-posts u-margin-top-xl">
            {blogPosts.map((post) => (
              <article className="c-post" key={post.title}>
                <Media src={post.image} alt={post.title} ratio="4 / 3" caption={post.category} />
                <span className="c-post_meta c-text -label-small">
                  <span>{post.date}</span>
                  <span>{post.readTime} de lecture</span>
                </span>
                <h2 className="c-heading -h3">{post.title}</h2>
                <p className="c-text -body-regular">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block
          label="Des décisions éclairées"
          title="Des repères concrets pour vos prochains choix numériques"
          theme="black"
          paragraphs={[
            "Nos sujets couvrent les questions qui reviennent au moment de lancer ou de faire évoluer un projet : comment réduire les risques d'intégration, quelles données préparer, comment définir un pilote, et comment prévoir l'exploitation une fois la solution utilisée au quotidien.",
            "Vous avez une question liée à votre organisation ? Partagez votre contexte avec notre équipe pour transformer une piste technologique en prochaines étapes réalistes.",
          ]}
        >
          <Media
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85"
            alt="Professionnels étudiant des informations sur un écran"
            ratio="16 / 7"
          />
          <Button label="Discuter d'un sujet" href="/consultation" />
        </Block>
      </Section>
    </Shell>
  )
}
