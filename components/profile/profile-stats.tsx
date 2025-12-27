"use client"

import { Trophy, Star, Sword, Flame, Target, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/lib/language-context"

const stats = {
  level: 58,
  class: "Asesina",
  weapon: "Dagas Gemelas",
  masteryPoints: 4850,
  maxMastery: 6000,
  participationPoints: 2450,
  eventsJoined: 42,
  streak: 14,
}

export function ProfileStats() {
  const { t } = useLanguage()
  const masteryPercent = (stats.masteryPoints / stats.maxMastery) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          Estadísticas del Personaje
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Level */}
          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t("profile.level")}</p>
                <p className="text-2xl font-bold">{stats.level}</p>
              </div>
            </div>
          </div>

          {/* Class */}
          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t("profile.class")}</p>
                <p className="text-xl font-bold">{stats.class}</p>
              </div>
            </div>
          </div>

          {/* Weapon */}
          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Sword className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t("profile.weapon")}</p>
                <p className="text-xl font-bold">{stats.weapon}</p>
              </div>
            </div>
          </div>

          {/* Mastery Points */}
          <div className="rounded-lg bg-muted/50 p-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">{t("profile.mastery")}</p>
                <p className="font-bold">
                  {stats.masteryPoints.toLocaleString()} / {stats.maxMastery.toLocaleString()}
                </p>
                <Progress value={masteryPercent} className="mt-2 h-2" />
              </div>
            </div>
          </div>

          {/* Participation Points */}
          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Trophy className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t("profile.participation")}</p>
                <p className="text-2xl font-bold">{stats.participationPoints.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Streak */}
          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                <Flame className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Racha de Actividad</p>
                <p className="text-2xl font-bold">{stats.streak} días</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
