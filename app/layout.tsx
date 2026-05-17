import type { Metadata, Viewport } from "next"
import { Inter, Fraunces } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/components/language-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
})

const SITE_URL = "https://visit-stp.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Visit São Tomé e Príncipe — The Untouched Paradise of Africa",
    template: "%s | Visit STP",
  },
  description:
    "Plan your trip to São Tomé and Príncipe — pristine beaches, lush rainforest, world-class cocoa, and warm hospitality. Curated itineraries, packages from €1,290, and on-the-ground experts.",
  keywords: [
    "São Tomé e Príncipe",
    "Sao Tome",
    "Principe Island",
    "Africa travel",
    "tropical island",
    "Pico Cão Grande",
    "cocoa tourism",
    "ecotourism Africa",
    "Visit STP",
    "biosphere reserve",
  ],
  authors: [{ name: "Visit São Tomé e Príncipe" }],
  creator: "Visit São Tomé e Príncipe",
  publisher: "Visit São Tomé e Príncipe",
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      "pt-PT": "/pt",
      fr: "/fr",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["pt_PT", "fr_FR"],
    url: SITE_URL,
    siteName: "Visit São Tomé e Príncipe",
    title: "Visit São Tomé e Príncipe — The Untouched Paradise of Africa",
    description:
      "Discover the untouched paradise of São Tomé and Príncipe. Curated itineraries, eco-luxury packages, and expert local guides.",
    images: [
      {
        url: "/images/hero-stp.jpg",
        width: 1200,
        height: 630,
        alt: "Aerial view of Pico Cão Grande and the rainforest of São Tomé",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visit São Tomé e Príncipe — The Untouched Paradise",
    description:
      "Curated itineraries, eco-luxury packages and expert local guides for the hidden gem of the Gulf of Guinea.",
    images: ["/images/hero-stp.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "travel",
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1B5E20" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1A0F" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: "Visit São Tomé e Príncipe",
  url: SITE_URL,
  logo: `${SITE_URL}/images/hero-stp.jpg`,
  description:
    "Official-style travel platform for São Tomé and Príncipe — itineraries, packages and local expertise.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "ST",
    addressLocality: "São Tomé",
  },
  sameAs: [
    "https://www.instagram.com/visitsaotomeeprincipe",
    "https://www.facebook.com/visitsaotomeeprincipe",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "hello@visit-stp.com",
    availableLanguage: ["English", "Portuguese", "French"],
  },
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Visit São Tomé e Príncipe",
  inLanguage: ["en", "pt-PT", "fr"],
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
}

const destinationSchema = {
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  name: "São Tomé and Príncipe",
  description:
    "An archipelago in the Gulf of Guinea with two main volcanic islands, UNESCO biosphere reserves, untouched beaches, rainforest and world-class cocoa.",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 0.1864,
    longitude: 6.6131,
  },
  touristType: ["Eco-tourism", "Adventure", "Cultural", "Beach"],
  includesAttraction: [
    { "@type": "TouristAttraction", name: "Pico Cão Grande" },
    { "@type": "TouristAttraction", name: "Praia Banana" },
    { "@type": "TouristAttraction", name: "Obô Natural Park" },
    { "@type": "TouristAttraction", name: "Roça Agostinho Neto" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} bg-background`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(destinationSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
