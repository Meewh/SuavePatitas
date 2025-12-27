"use client"

import { useState } from "react"
import { Heart, ThumbsUp, Star, Plus, Film, Tv, Clapperboard, Filter } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useMoviesStore } from "@/lib/movies-store"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export interface Movie {
  id: string
  title: string
  year: string
  type: "movie" | "series" | "anime"
  genre: string
  poster: string
  votes: number
  favorites: number
  recommendedBy: string
  description: string
}

const movies: Movie[] = [
  {
    id: "1",
    title: "Your Name",
    year: "2016",
    type: "anime",
    genre: "Romance, Drama",
    poster: "/anime-movie-poster.jpg",
    votes: 24,
    favorites: 18,
    recommendedBy: "LunaFelina",
    description: "Dos adolescentes comparten una conexión mágica al intercambiar cuerpos.",
  },
  {
    id: "2",
    title: "Demon Slayer",
    year: "2019",
    type: "anime",
    genre: "Acción, Fantasía",
    poster: "/demon-slayer-poster.jpg",
    votes: 21,
    favorites: 15,
    recommendedBy: "NightPaws",
    description: "Un joven cazador de demonios busca vengar a su familia.",
  },
  {
    id: "3",
    title: "Spirited Away",
    year: "2001",
    type: "anime",
    genre: "Fantasía, Aventura",
    poster: "/spirited-away-poster.jpg",
    votes: 19,
    favorites: 22,
    recommendedBy: "WhiskerBlade",
    description: "Una niña debe trabajar en un baño mágico para salvar a sus padres.",
  },
  {
    id: "4",
    title: "Attack on Titan",
    year: "2013",
    type: "anime",
    genre: "Acción, Drama",
    poster: "/attack-titan-poster.jpg",
    votes: 18,
    favorites: 14,
    recommendedBy: "MeowMaster",
    description: "La humanidad lucha por sobrevivir contra gigantes devoradores.",
  },
  {
    id: "5",
    title: "Interstellar",
    year: "2014",
    type: "movie",
    genre: "Ciencia Ficción",
    poster: "/interstellar-poster.jpg",
    votes: 16,
    favorites: 12,
    recommendedBy: "PurrfectAim",
    description: "Un grupo de exploradores viaja a través de un agujero de gusano.",
  },
  {
    id: "6",
    title: "Breaking Bad",
    year: "2008",
    type: "series",
    genre: "Drama, Crimen",
    poster: "/breaking-bad-poster.jpg",
    votes: 14,
    favorites: 10,
    recommendedBy: "CatNinja",
    description: "Un profesor de química se convierte en fabricante de metanfetamina.",
  },
]

const typeIcons = {
  movie: Film,
  series: Tv,
  anime: Clapperboard,
}

export function MoviesGrid() {
  const { t } = useLanguage()
  const { openRecommendModal } = useMoviesStore()
  const [activeTab, setActiveTab] = useState("all")
  const [votedMovies, setVotedMovies] = useState<string[]>([])
  const [favoriteMovies, setFavoriteMovies] = useState<string[]>([])

  const filteredMovies = movies.filter((movie) => activeTab === "all" || movie.type === activeTab)

  const handleVote = (movieId: string) => {
    setVotedMovies((prev) => (prev.includes(movieId) ? prev.filter((id) => id !== movieId) : [...prev, movieId]))
  }

  const handleFavorite = (movieId: string) => {
    setFavoriteMovies((prev) => (prev.includes(movieId) ? prev.filter((id) => id !== movieId) : [...prev, movieId]))
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header with filters and add button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all" className="gap-1.5">
                <Filter className="h-4 w-4" />
                Todas
              </TabsTrigger>
              <TabsTrigger value="movie" className="gap-1.5">
                <Film className="h-4 w-4" />
                Películas
              </TabsTrigger>
              <TabsTrigger value="series" className="gap-1.5">
                <Tv className="h-4 w-4" />
                Series
              </TabsTrigger>
              <TabsTrigger value="anime" className="gap-1.5">
                <Clapperboard className="h-4 w-4" />
                Anime
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Button onClick={openRecommendModal} className="gap-2">
            <Plus className="h-4 w-4" />
            {t("movies.recommend")}
          </Button>
        </div>

        {/* Movies Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMovies.map((movie) => {
            const TypeIcon = typeIcons[movie.type]
            const isVoted = votedMovies.includes(movie.id)
            const isFavorite = favoriteMovies.includes(movie.id)

            return (
              <Card key={movie.id} className="overflow-hidden transition-all hover:shadow-lg">
                <div className="relative aspect-[2/3]">
                  <img
                    src={movie.poster || "/placeholder.svg"}
                    alt={movie.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Type badge */}
                  <Badge className="absolute right-2 top-2 gap-1 bg-black/50 backdrop-blur-sm">
                    <TypeIcon className="h-3 w-3" />
                    {movie.type === "movie" ? "Película" : movie.type === "series" ? "Serie" : "Anime"}
                  </Badge>

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-semibold text-white">{movie.title}</h3>
                    <p className="mt-1 text-sm text-white/70">
                      {movie.year} • {movie.genre}
                    </p>
                    <p className="mt-1 text-xs text-white/50">Recomendado por {movie.recommendedBy}</p>
                  </div>
                </div>

                <CardContent className="p-4">
                  <p className="line-clamp-2 text-sm text-muted-foreground">{movie.description}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={cn("gap-1.5", isVoted && "text-blue-500")}
                            onClick={() => handleVote(movie.id)}
                          >
                            <ThumbsUp className={cn("h-4 w-4", isVoted && "fill-current")} />
                            {movie.votes + (isVoted ? 1 : 0)}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>{t("movies.vote")}</TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={cn("gap-1.5", isFavorite && "text-red-500")}
                            onClick={() => handleFavorite(movie.id)}
                          >
                            <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
                            {movie.favorites + (isFavorite ? 1 : 0)}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>{t("movies.favorites")}</TooltipContent>
                      </Tooltip>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span>{((movie.votes + movie.favorites) / 5).toFixed(1)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </TooltipProvider>
  )
}
