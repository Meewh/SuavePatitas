import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { GuidesAssistant } from "@/components/guides/guides-assistant"
import { GuidesList } from "@/components/guides/guides-list"
import { RecommendedGuides } from "@/components/guides/recommended-guides"

export default function GuidesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Centro de Guías</h1>
            <p className="mt-2 text-muted-foreground">Encuentra guías personalizadas para mejorar tu experiencia</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <GuidesList />
            </div>
            <div className="space-y-6">
              <GuidesAssistant />
              <RecommendedGuides />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
