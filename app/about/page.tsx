import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { AboutHistory } from "@/components/about/about-history"
import { AboutValues } from "@/components/about/about-values"
import { AboutRules } from "@/components/about/about-rules"
import { AboutTeam } from "@/components/about/about-team"
import { AboutGuide } from "@/components/about/about-guide"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <AboutHistory />
            <AboutValues />
          </div>
          <div className="mt-12">
            <AboutRules />
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <AboutTeam />
            <AboutGuide />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
