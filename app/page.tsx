import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedGames } from "@/components/featured-games"
import { LatestNews } from "@/components/latest-news"
import { CallToAction } from "@/components/call-to-action"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20">
        {" "}
        <HeroSection />
        <FeaturedGames />
        <LatestNews />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
