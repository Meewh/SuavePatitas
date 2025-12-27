"use client"

import { useState } from "react"
import { Trophy, Medal, Award, Star, Crown, Sparkles, Heart, ThumbsUp, PartyPopper } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { CatDecoration } from "@/components/cat-decoration"
import { cn } from "@/lib/utils"

interface Player {
  id: string
  name: string
  points: number
  avatar: string
  level: number
  class: string
  badges: string[]
  streak: number
}

const players: Player[] = [
  {
    id: "1",
    name: "LunaFelina",
    points: 2450,
    avatar: "/anime-girl-cat-ears.jpg",
    level: 58,
    class: "Asesina",
    badges: ["crown", "star", "paw"],
    streak: 14,
  },
  {
    id: "2",
    name: "NightPaws",
    points: 2280,
    avatar: "/anime-boy-warrior.jpg",
    level: 55,
    class: "Guerrero",
    badges: ["star", "paw"],
    streak: 10,
  },
  {
    id: "3",
    name: "WhiskerBlade",
    points: 2150,
    avatar: "/anime-character-sword.jpg",
    level: 54,
    class: "Espadachín",
    badges: ["paw"],
    streak: 8,
  },
  {
    id: "4",
    name: "MeowMaster",
    points: 1980,
    avatar: "/anime-mage-character.jpg",
    level: 52,
    class: "Mago",
    badges: ["star"],
    streak: 6,
  },
  {
    id: "5",
    name: "PurrfectAim",
    points: 1850,
    avatar: "/anime-archer-character.jpg",
    level: 51,
    class: "Arquero",
    badges: ["paw"],
    streak: 5,
  },
  {
    id: "6",
    name: "CatNinja",
    points: 1720,
    avatar: "/anime-ninja-character.jpg",
    level: 50,
    class: "Ninja",
    badges: [],
    streak: 4,
  },
  {
    id: "7",
    name: "FurryFighter",
    points: 1590,
    avatar: "/anime-fighter-character.jpg",
    level: 48,
    class: "Luchador",
    badges: ["paw"],
    streak: 3,
  },
  {
    id: "8",
    name: "SoftClaw",
    points: 1480,
    avatar: "/anime-healer-character.jpg",
    level: 47,
    class: "Sanador",
    badges: [],
    streak: 2,
  },
  {
    id: "9",
    name: "KittyTank",
    points: 1350,
    avatar: "/anime-tank-character.jpg",
    level: 45,
    class: "Tanque",
    badges: [],
    streak: 1,
  },
  {
    id: "10",
    name: "Pawsitive",
    points: 1220,
    avatar: "/anime-support-character.jpg",
    level: 44,
    class: "Soporte",
    badges: [],
    streak: 0,
  },
]

const rankStyles = [
  {
    bg: "bg-gradient-to-r from-yellow-500/20 to-amber-500/10",
    border: "border-yellow-500/30",
    icon: Trophy,
    iconColor: "text-yellow-500",
    ring: "ring-2 ring-yellow-500/30",
  },
  {
    bg: "bg-gradient-to-r from-zinc-400/20 to-zinc-300/10",
    border: "border-zinc-400/30",
    icon: Medal,
    iconColor: "text-zinc-400",
    ring: "ring-2 ring-zinc-400/30",
  },
  {
    bg: "bg-gradient-to-r from-amber-600/20 to-orange-500/10",
    border: "border-amber-600/30",
    icon: Award,
    iconColor: "text-amber-600",
    ring: "ring-2 ring-amber-600/30",
  },
]

const reactions = [
  { icon: Heart, label: "Love", color: "text-red-500" },
  { icon: ThumbsUp, label: "Like", color: "text-blue-500" },
  { icon: PartyPopper, label: "Celebrate", color: "text-yellow-500" },
  { icon: Sparkles, label: "Amazing", color: "text-purple-500" },
]

const badgeIcons: Record<string, { icon: typeof Star; color: string; label: string }> = {
  crown: { icon: Crown, color: "text-yellow-500", label: "Guild Leader" },
  star: { icon: Star, color: "text-purple-500", label: "Top Contributor" },
  paw: { icon: CatDecoration as never, color: "text-primary", label: "Soft Kitty Member" },
}

export function RankingList() {
  const [playerReactions, setPlayerReactions] = useState<Record<string, string[]>>({})

  const addReaction = (playerId: string, reaction: string) => {
    setPlayerReactions((prev) => ({
      ...prev,
      [playerId]: [...(prev[playerId] || []), reaction],
    }))
  }

  return (
    <TooltipProvider>
      <div className="space-y-4">
        {players.map((player, index) => {
          const rankStyle = rankStyles[index] || {
            bg: "bg-muted/50",
            border: "border-transparent",
            icon: null,
            iconColor: "",
            ring: "",
          }
          const RankIcon = rankStyle.icon

          return (
            <Card
              key={player.id}
              className={cn(
                "overflow-hidden border transition-all duration-300 hover:scale-[1.01] hover:shadow-lg",
                rankStyle.bg,
                rankStyle.border,
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  {/* Rank Number */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center">
                    {RankIcon ? (
                      <RankIcon className={cn("h-8 w-8", rankStyle.iconColor)} />
                    ) : (
                      <span className="text-2xl font-bold text-muted-foreground">#{index + 1}</span>
                    )}
                  </div>

                  {/* Avatar */}
                  <Avatar className={cn("h-14 w-14 shrink-0", rankStyle.ring)}>
                    <AvatarImage src={player.avatar || "/placeholder.svg"} alt={player.name} />
                    <AvatarFallback>{player.name[0]}</AvatarFallback>
                  </Avatar>

                  {/* Player Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-semibold">{player.name}</h3>
                      {/* Cat-themed badges */}
                      {player.badges.map((badge) => {
                        const badgeInfo = badgeIcons[badge]
                        if (!badgeInfo) return null
                        if (badge === "paw") {
                          return (
                            <Tooltip key={badge}>
                              <TooltipTrigger>
                                <CatDecoration variant="paw" className="h-4 w-4 fill-primary" />
                              </TooltipTrigger>
                              <TooltipContent>{badgeInfo.label}</TooltipContent>
                            </Tooltip>
                          )
                        }
                        const BadgeIcon = badgeInfo.icon
                        return (
                          <Tooltip key={badge}>
                            <TooltipTrigger>
                              <BadgeIcon className={cn("h-4 w-4", badgeInfo.color)} />
                            </TooltipTrigger>
                            <TooltipContent>{badgeInfo.label}</TooltipContent>
                          </Tooltip>
                        )
                      })}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span>Lvl {player.level}</span>
                      <span className="text-xs">|</span>
                      <span>{player.class}</span>
                      {player.streak > 0 && (
                        <>
                          <span className="text-xs">|</span>
                          <span className="flex items-center gap-1 text-orange-500">
                            <Sparkles className="h-3 w-3" />
                            {player.streak} días
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Points */}
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="secondary" className="font-mono text-base">
                      {player.points.toLocaleString()} pts
                    </Badge>

                    {/* Reactions */}
                    <div className="flex items-center gap-1">
                      {reactions.map((reaction) => (
                        <Tooltip key={reaction.label}>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => addReaction(player.id, reaction.label)}
                            >
                              <reaction.icon
                                className={cn(
                                  "h-4 w-4 transition-transform hover:scale-125",
                                  playerReactions[player.id]?.includes(reaction.label)
                                    ? cn(reaction.color, "fill-current")
                                    : "text-muted-foreground",
                                )}
                              />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>{reaction.label}</TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </TooltipProvider>
  )
}
