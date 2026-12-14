import type { Metadata } from "next"
import {
  Block,
  Button,
  Lines,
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
  title: "Cloud Privé & Infrastructure Sécurisée",
  description:
    "Cloud privé local, isolation totale et sécurisation de vos environnements AWS, Azure ou Google Cloud avec AIBC.",
}

export default function CloudSolutions() {
  return (
    <Shell footer={{ thanks: "Prêt à sécuriser votre infrastructure ?" }}>
      <PageHero
        lines={["Cloud", "Privé"]}
        eyebrow="Sécurité & Performance"
        lead="Cloud Privé & Infrastructure Sécurisée"
        description="Reprenez le contrôle de vos données avec notre infrastructure locale privée ou sécurisez votre environnement cloud existant grâce à notre expertise."
        actions={[
          { label: "Consulter un expert Cloud", href: "/consultation" },
          { label: "Découvrir notre approche", href: "#approche" },
        ]}
      />

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <div className="c-header-theme-toggler" data-scroll data-scroll-repeat data-scroll-call="changeHeaderTheme" data-scroll-offset="100%,0" data-scroll-ignore-fold />
        <Rail text="Souveraineté des données" glyph="🔷" />
        <div className="o-container">
          <Block
            label="Pourquoi AIBC"
            title="Pourquoi choisir le Cloud Privé AIBC ?"
            paragraphs={[
              "Contrairement aux solutions de cloud public, notre Cloud Privé vous offre une isolation totale et une infrastructure dédiée.",
            ]}
          />
          <div className="u-margin-top-lg">
            <List
              items={[
                { title: "Hébergement Local", description: "Vos données ne quittent jamais le territoire, garantissant souveraineté et conformité." },
                { title: "Isolation Totale", description: "Ressources dédiées pour éviter les baisses de performance dues aux « voisins bruyants »." },
                { title: "Sécurité de Niveau Bancaire", description: "Chiffrement de bout en bout et surveillance 24/7 par nos experts SOC." },
              ]}
            />
          </div>
        </div>
      </section>

      <Section theme="black" className="u-padding-bottom-2xl">
        <SectionHeading title={["Cloud", "public"]} left={<>AWS · Azure</>} right={<>Google Cloud</>} />
        <Block
          label="Sécurisation du Cloud Public"
          title="Vous utilisez déjà AWS, Azure ou Google Cloud ? Nous vous aidons à les rendre impénétrables."
          theme="black"
        >
          <Lines
            items={[
              "Audit de Sécurité Cloud",
              "Gestion des Identités (IAM)",
              "Conformité RGPD & Locale",
              "Gestion des Vulnérabilités",
              "Firewall & WAF Avancé",
              "Backup & Disaster Recovery",
            ]}
          />
        </Block>
      </Section>

      <Section theme="white" className="u-padding-top-xl u-padding-bottom-xl" id="approche">
        <Block
          label="Continuité d'activité"
          title="Une infrastructure pensée pour les imprévus, pas seulement pour le jour du lancement"
          paragraphs={[
            "La disponibilité dépend autant de la préparation que de la technologie. Nous vous aidons à clarifier les services prioritaires, les dépendances, les objectifs de reprise et les responsabilités en cas d'incident. Les sauvegardes doivent être protégées, testées et associées à une procédure que les équipes peuvent réellement appliquer.",
            "Selon votre contexte, le plan peut inclure une migration progressive, une coexistence temporaire avec l'existant, des tests de restauration et une supervision adaptée. Le périmètre est documenté avant d'engager les opérations afin de réduire les interruptions et les coûts inattendus.",
          ]}
        >
          <Media
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85"
            alt="Infrastructure informatique et équipements réseau"
            ratio="16 / 7"
            caption="Des choix d'hébergement alignés sur vos données, vos risques et vos exigences métier."
          />
        </Block>
      </Section>

      <section className="u-relative u-padding-bottom-2xl" data-theme="white">
        <StickyHeading title="Sécurité" description="Un cadre de décision clair, construit avec votre équipe." />
        <div className="o-container u-margin-top-sm">
          <Block
            label="Un cadre de décision clair"
            title="Ce que nous cadrons avec votre équipe"
            paragraphs={[
              "Le bon modèle n'est pas forcément « tout privé » ou « tout public ». Nous comparons les contraintes opérationnelles, réglementaires et financières pour définir une architecture cohérente avec votre réalité, puis organisons la transition à un rythme maîtrisé.",
            ]}
          />
          <div className="u-margin-top-lg">
            <Steps
              items={[
                { title: "Architecture et coûts", text: "Comprendre les charges, les dépendances et les besoins de capacité avant de choisir les composants." },
                { title: "Accès et protection", text: "Définir les identités, les privilèges, le chiffrement, la journalisation et les procédures de revue." },
                { title: "Exploitation et réversibilité", text: "Préciser qui surveille, qui intervient, comment les données sont restaurées et comment le dispositif peut évoluer." },
              ]}
            />
          </div>
          <div className="u-margin-top-lg">
            <Button label="Demandez une consultation gratuite" href="/consultation" />
          </div>
        </div>
      </section>
    </Shell>
  )
}
