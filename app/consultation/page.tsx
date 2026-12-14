import type { Metadata } from "next"
import { Block, List, Media, PageHero, Rail, Section, Shell, Steps } from "@/components/landing/kit"
import { ContactForm } from "@/components/landing/contact-form"
import { general } from "@/components/landing/content"

export const metadata: Metadata = {
  title: "Consultation Digitale",
  description:
    "Planifiez votre consultation digitale avec AIBC : IA, Cloud ou Automatisation. Contact : contact@aibc.tn.",
}

export default function Consultation() {
  return (
    <Shell footer={{ thanks: "On attend votre message." }}>
      <PageHero
        lines={["Prendre", "contact"]}
        eyebrow={general.locations}
        lead="Planifiez votre Consultation Digitale"
        description="Discutons de vos projets d'IA, de Cloud ou d'Automatisation. Notre équipe est à votre écoute pour comprendre vos contraintes, préciser les options possibles et identifier une première étape utile, sans vous imposer une solution prédéfinie."
        actions={[
          { label: "Remplir le formulaire", href: "#formulaire" },
          { label: general.email, href: `mailto:${general.email}`, icon: "mail" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white" id="formulaire">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text="Consultation digitale" glyph="🔷" />
        <div className="o-container">
          <Block label="Envoyez-nous un message" title="Remplissez le formulaire, nous vous recontacterons.">
            <ContactForm />
          </Block>

          <div className="u-margin-top-xl">
            <Block label="Contactez-nous directement" half>
              <List
                items={[
                  { title: "Email", description: general.email },
                  { title: "Siège social", description: "Tunis, Tunisie · International" },
                ]}
              />
            </Block>
          </div>
          <div className="u-margin-top-lg">
            <Media src="/teamred.jpg" alt="Équipe AIBC en réunion" ratio="16 / 7" />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-top-xl u-padding-bottom-2xl">
        <Block
          label="Un premier échange utile"
          title="Vous n'avez pas besoin d'un cahier des charges complet"
          theme="black"
          paragraphs={[
            "Quelques éléments sur votre situation suffisent pour préparer la conversation. Nous pouvons préciser ensemble le problème à résoudre, les personnes concernées et les contraintes à prendre en compte.",
          ]}
        />
        <div className="u-margin-top-lg">
          <Steps
            items={[
              { title: "Votre contexte", text: "Présentez votre activité, vos utilisateurs et la difficulté qui vous a conduit à chercher une solution." },
              { title: "Vos contraintes", text: "Mentionnez les outils déjà en place, les exigences de sécurité, les délais ou les dépendances connues." },
              { title: "La prochaine étape", text: "Nous identifions les informations manquantes et le format de cadrage adapté à la maturité de votre projet." },
            ]}
          />
        </div>
      </Section>
    </Shell>
  )
}
