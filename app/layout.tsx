import type React from "react"
import "@/styles/globals.css"
import "./landing.css"
import "./landing-pages.css"
import { Inter } from "next/font/google"
import localFont from "next/font/local"
import type { Metadata } from "next"

import { ThemeProvider } from "@/components/theme-provider"
import { LangProvider } from "@/components/landing/i18n"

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

export const metadata: Metadata = {
  title: {
    default: "AIBC - Transformation Digitale & Solutions Innovantes",
    template: "%s | AIBC",
  },
  description:
    "AIBC vous accompagne dans votre transformation digitale : Cloud Privé, AI & Data, Solutions Web & Cloud, et Automatisation sécurisée.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${aibcDisplay.variable} ${aibcSerif.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/image.png" />
        <link rel="apple-touch-icon" href="/image.png" />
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
