"use client"

import { Users, Trophy, Star, Flame } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CatDecoration } from "@/components/cat-decoration"

const stats = [
  { icon: Users, label: "Miembros Activos", value: "42" },
  { icon: Trophy, label: "Eventos Este Mes", value: "18" },
  { icon: Star, label: "Puntos Totales", value: "28.4K" },
  { icon: Flame, label: "Racha Máxima", value: "14 días" },
]

export function RankingStats() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            Estadísticas de la Hermandad
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Cómo ganar puntos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <CatDecoration variant="paw" className="mt-1 h-4 w-4 shrink-0 fill-primary/50" />
            <p>Participar en eventos de la hermandad (+50-100 pts)</p>
          </div>
          <div className="flex items-start gap-2">
            <CatDecoration variant="paw" className="mt-1 h-4 w-4 shrink-0 fill-primary/50" />
            <p>Ayudar a otros miembros (+20 pts)</p>
          </div>
          <div className="flex items-start gap-2">
            <CatDecoration variant="paw" className="mt-1 h-4 w-4 shrink-0 fill-primary/50" />
            <p>Completar raids semanales (+150 pts)</p>
          </div>
          <div className="flex items-start gap-2">
            <CatDecoration variant="paw" className="mt-1 h-4 w-4 shrink-0 fill-primary/50" />
            <p>Mantener racha de actividad (+10 pts/día)</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
