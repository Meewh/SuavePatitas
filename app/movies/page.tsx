import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MoviesGrid } from "@/components/movies/movies-grid"
import { NextWatchSection } from "@/components/movies/next-watch-section"
import { RecommendMovieModal } from "@/components/movies/recommend-movie-modal"

export default function MoviesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Pelis y Series</h1>
            <p className="mt-2 text-muted-foreground">Recomienda, vota y disfruta contenido con la hermandad</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <MoviesGrid />
            </div>
            <div>
              <NextWatchSection />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <RecommendMovieModal />
    </div>
  )
}
