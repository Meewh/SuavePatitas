import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { RankingList } from "@/components/ranking/ranking-list"
import { RankingStats } from "@/components/ranking/ranking-stats"

export default function RankingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Top 10 Jugadores</h1>
            <p className="mt-2 text-muted-foreground">Los miembros más activos de nuestra hermandad</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RankingList />
            </div>
            <div>
              <RankingStats />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
