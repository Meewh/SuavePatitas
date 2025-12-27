import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { GuildInfoSection } from "@/components/home/guild-info-section"
import { TopPlayersSection } from "@/components/home/top-players-section"
import { UpcomingEventsSection } from "@/components/home/upcoming-events-section"
import { GuidesPreviewSection } from "@/components/home/guides-preview-section"
import { TopMovieSection } from "@/components/home/top-movie-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <GuildInfoSection />
        <div className="container mx-auto grid gap-8 px-4 py-12 lg:grid-cols-3">
          <TopPlayersSection />
          <UpcomingEventsSection />
          <div className="space-y-8">
            <GuidesPreviewSection />
            <TopMovieSection />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
