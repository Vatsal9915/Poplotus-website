import Navigation from "@/components/navigation"
import AboutHero from "@/components/about-hero"
import BrandMission from "@/components/brand-mission"
import Timeline from "@/components/timeline"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <AboutHero />
        <BrandMission />
        <Timeline />
      </main>
      <Footer />
    </div>
  )
}
