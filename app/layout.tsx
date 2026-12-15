import type React from "react"
import "@/styles/globals.css"
import "./landing.css"
import "./landing-pages.css"
import { Inter } from "next/font/google"
import localFont from "next/font/local"
import type { Metadata, Viewport } from "next"

import { ThemeProvider } from "@/components/theme-provider"
import { LangProvider } from "@/components/landing/i18n"
import { pageMetadata, SITE_URL } from "@/components/landing/seo"
import { links } from "@/components/landing/content"

const inter = Inter({ subsets: ["latin"] })

// Free stand-ins for Locomotive's commercial fonts (Helvetica Now Display / PP Locomotive New), SIL OFL.
const aibcDisplay = localFont({
  src: "./fonts/InterTight-Variable.woff2",
  variable: "--font-aibc-display",
  weight: "100 900",
  display: "swap",
})
const aibcSerif = localFont({
  src: "./fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-aibc-serif",
  weight: "200 800",
  display: "swap",
})

const home = pageMetadata("home")

export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AIBC - Transformation Digitale & Solutions Innovantes",
    template: "%s | AIBC",
  },
  applicationName: "AIBC",
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#ff3131",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${aibcDisplay.variable} ${aibcSerif.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "AIBC",
              url: SITE_URL,
              logo: `${SITE_URL}/icon.png`,
              email: "contact@aibc.tn",
              sameAs: [links.linkedin, links.morchedFacebook],
              owns: {
                "@type": "SoftwareApplication",
                name: "Morched",
                url: links.morched,
                applicationCategory: "EducationalApplication",
                description: "Assistant juridique intelligent pour le droit tunisien.",
              },
            }),
          }}
        />
        <link rel="alternate" hrefLang="fr" href="https://web.aibc.tn/?lang=fr" />
        <link rel="alternate" hrefLang="en" href="https://web.aibc.tn/?lang=en" />
        <link rel="alternate" hrefLang="de" href="https://web.aibc.tn/?lang=de" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <LangProvider>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
