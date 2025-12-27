"use client"

import Link from "next/link"
import { Film, ChevronRight, Heart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function TopMovieSection() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Film className="h-4 w-4 text-primary" />
          {t("home.topMovie")}
        </CardTitle>
        <Button variant="ghost" size="sm" className="h-7 px-2" asChild>
          <Link href="/movies">
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
          <div className="h-16 w-12 overflow-hidden rounded-md bg-primary/10">
            <img src="/anime-movie-poster.jpg" alt="Movie poster" className="h-full w-full object-cover" />
          </div>
          <div className="flex-1">
            <p className="font-medium">Your Name</p>
            <p className="text-sm text-muted-foreground">Anime - 2016</p>
            <div className="mt-1 flex items-center gap-1 text-sm text-primary">
              <Heart className="h-3 w-3 fill-current" />
              <span>24 votos</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
