import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { MobileCtaBar } from "@/components/mobile-cta-bar"
import { Hero } from "@/components/sections/hero"
import { StatsBar } from "@/components/sections/stats-bar"
import { WhyStp } from "@/components/sections/why-stp"
import { Destinations } from "@/components/sections/destinations"
import { Packages } from "@/components/sections/packages"
import { Experiences } from "@/components/sections/experiences"
import { Testimonials } from "@/components/sections/testimonials"
import { InteractiveMap } from "@/components/sections/interactive-map"
import { PracticalInfo } from "@/components/sections/practical-info"
import { StoryVideo } from "@/components/sections/story-video"
import { BlogPreview } from "@/components/sections/blog-preview"
import { LeadForm } from "@/components/sections/lead-form"

const SITE_URL = "https://visit-stp.vercel.app"

const tripSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: "Two Islands, One Story — São Tomé e Príncipe",
  description:
    "8-night signature itinerary across both islands of São Tomé e Príncipe — beaches, rainforest, cocoa plantations and inter-island flight included.",
  itinerary: [
    { "@type": "Place", name: "São Tomé Capital" },
    { "@type": "Place", name: "Lagoa Azul" },
    { "@type": "Place", name: "Pico Cão Grande" },
    { "@type": "Place", name: "Praia Banana, Príncipe" },
  ],
  offers: {
    "@type": "Offer",
    price: "2190",
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    validFrom: "2026-01-01",
    url: `${SITE_URL}/#packages`,
  },
}

const aggregateRatingSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Visit São Tomé e Príncipe — Curated Itineraries & Packages",
  description:
    "Tailor-made trips and travel packages to São Tomé and Príncipe with local trip designers.",
  brand: { "@type": "Brand", name: "Visit STP" },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "487",
    bestRating: "5",
    worstRating: "1",
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need a visa to visit São Tomé and Príncipe?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Travellers from the EU, UK, US, Canada and most African countries can enter visa-free for up to 15 days. An online e-visa is available for stays up to 90 days for ~$30.",
      },
    },
    {
      "@type": "Question",
      name: "When is the best time to visit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "June to September (gravana) is the dry, cooler season — ideal for beaches and hiking. December to February is hotter with short rains, and excellent for diving. Whales pass between July and October.",
      },
    },
    {
      "@type": "Question",
      name: "What is the currency and can I use cards?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The local currency is the Dobra (STN). Euros are widely accepted. Cards work in major hotels and restaurants but cash is needed for markets and rural areas. ATMs are available in São Tomé city.",
      },
    },
    {
      "@type": "Question",
      name: "Is São Tomé and Príncipe safe?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "STP is one of Africa's safest destinations with very low crime rates. Standard travel precautions apply. A yellow fever certificate is required, and malaria prophylaxis is recommended.",
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <StatsBar />
        <WhyStp />
        <Destinations />
        <StoryVideo />
        <Packages />
        <Experiences />
        <InteractiveMap />
        <Testimonials />
        <PracticalInfo />
        <BlogPreview />
        <LeadForm />
      </main>
      <SiteFooter />
      <MobileCtaBar />
    </>
  )
}
