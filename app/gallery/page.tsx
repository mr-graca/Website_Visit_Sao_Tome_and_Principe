import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GalleryGrid } from "@/components/sections/gallery-grid"

export const metadata = {
  title: "Galeria & Histórias — Visit STP",
  description: "Fotografia e histórias autênticas de São Tomé e Príncipe. Praias, floresta, cultura e pessoas.",
}

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <GalleryGrid />
      </main>
      <SiteFooter />
    </>
  )
}
