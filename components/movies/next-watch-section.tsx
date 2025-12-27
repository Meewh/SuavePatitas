"use client"

import { Calendar, Clock, Trophy, Users, Popcorn } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function NextWatchSection() {
  const { t } = useLanguage()

  return (
    <div className="space-y-4">
      {/* Winner / Next Watch */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            {t("movies.nextWatch")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <img src="/anime-movie-poster.jpg" alt="Your Name" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-3 left-3">
              <Badge className="bg-yellow-500 text-black">Ganador</Badge>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Your Name</h3>
            <p className="text-sm text-muted-foreground">Anime • 2016 • Romance, Drama</p>
          </div>

          <div className="space-y-2 rounded-lg bg-muted/50 p-3">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>Viernes, 31 de Enero</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>22:00 UTC-3</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span>12 confirmados</span>
            </div>
          </div>

          <Button className="w-full gap-2">
            <Popcorn className="h-4 w-4" />
            Confirmar Asistencia
          </Button>
        </CardContent>
      </Card>

      {/* Schedule info */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Horarios Sugeridos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-lg bg-muted/50 p-2">
            <span>Viernes</span>
            <span className="text-muted-foreground">22:00 - 00:00</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-muted/50 p-2">
            <span>Sábado</span>
            <span className="text-muted-foreground">16:00 - 18:00</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-muted/50 p-2">
            <span>Domingo</span>
            <span className="text-muted-foreground">20:00 - 22:00</span>
          </div>
        </CardContent>
      </Card>

      {/* Voting ends */}
      <Card>
        <CardContent className="p-4 text-center">
          <p className="text-sm text-muted-foreground">La votación cierra en</p>
          <p className="mt-1 text-2xl font-bold text-primary">2 días 14h 32m</p>
        </CardContent>
      </Card>
    </div>
  )
}
