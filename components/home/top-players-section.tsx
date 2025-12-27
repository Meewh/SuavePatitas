"use client"

import Link from "next/link"
import { Trophy, Medal, Award, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

const topPlayers = [
  { name: "LunaFelina", points: 2450, avatar: "/anime-girl-cat-ears.jpg" },
  { name: "NightPaws", points: 2280, avatar: "/anime-boy-warrior.jpg" },
  { name: "WhiskerBlade", points: 2150, avatar: "/anime-character-sword.jpg" },
]

const rankIcons = [Trophy, Medal, Award]
const rankColors = ["text-yellow-500", "text-zinc-400", "text-amber-600"]

export function TopPlayersSection() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          {t("home.topPlayers")}
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/ranking" className="gap-1">
            {t("common.viewAll")}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {topPlayers.map((player, index) => {
          const RankIcon = rankIcons[index]
          return (
            <div
              key={player.name}
              className="flex items-center gap-3 rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted"
            >
              <div className={`flex h-8 w-8 items-center justify-center ${rankColors[index]}`}>
                <RankIcon className="h-5 w-5" />
              </div>
              <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                <AvatarImage src={player.avatar || "/placeholder.svg"} alt={player.name} />
                <AvatarFallback>{player.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-medium">{player.name}</p>
              </div>
              <Badge variant="secondary" className="font-mono">
                {player.points.toLocaleString()} pts
              </Badge>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
