import type React from "react"
import "@/styles/globals.css"
import "./landing.css"
import "./landing-pages.css"
import "./theme-ngo.css"
import "./theme-foundation.css"
import { Inter } from "next/font/google"
import localFont from "next/font/local"
import type { Metadata, Viewport } from "next"

import { ThemeProvider } from "@/components/theme-provider"
import { LangProvider } from "@/components/landing/i18n"
import { pageMetadata, SITE_URL } from "@/components/landing/seo"
import { JsonLd, siteGraph } from "@/components/landing/structured-data"
import { Analytics } from "@vercel/analytics/react"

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

// Editorial serif for headlines (Newsreader, SIL OFL)
const aibcEditorial = localFont({
  src: [
    { path: "./fonts/Newsreader-Variable.woff2", style: "normal" },
    { path: "./fonts/Newsreader-Italic-Variable.woff2", style: "italic" },
  ],
  variable: "--font-aibc-editorial",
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
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Google Search Console: set GOOGLE_SITE_VERIFICATION in Vercel to the code Google gives you
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#f2e7da",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${aibcDisplay.variable} ${aibcSerif.variable} ${aibcEditorial.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd data={siteGraph} />
        {/* Photos come from these servers: open the connection early */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://images.pexels.com" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <LangProvider>{children}</LangProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
