import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { MenuSection } from "@/components/menu-section"
import { HoursSection } from "@/components/hours-section"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <HoursSection />
      <Gallery />
      <Contact />
      <Newsletter />
      <Footer />
    </main>
  )
}
