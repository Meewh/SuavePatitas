"use client"

import { Users, Crown, Shield } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"

const team = [
  {
    name: "LunaFelina",
    role: "Líder",
    avatar: "/anime-girl-cat-ears.jpg",
    badge: { icon: Crown, color: "text-yellow-500", label: "Líder" },
  },
  {
    name: "NightPaws",
    role: "Co-Líder",
    avatar: "/anime-boy-warrior.jpg",
    badge: { icon: Crown, color: "text-amber-500", label: "Co-Líder" },
  },
  {
    name: "WhiskerBlade",
    role: "Moderador",
    avatar: "/anime-character-sword.jpg",
    badge: { icon: Shield, color: "text-blue-500", label: "Mod" },
  },
  {
    name: "MeowMaster",
    role: "Moderador",
    avatar: "/anime-mage-character.jpg",
    badge: { icon: Shield, color: "text-blue-500", label: "Mod" },
  },
]

export function AboutTeam() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          {t("about.team")}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        {team.map((member, index) => (
          <div key={index} className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
            <Avatar className="h-12 w-12 ring-2 ring-primary/20">
              <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
              <AvatarFallback>{member.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold">{member.name}</p>
                <member.badge.icon className={`h-4 w-4 ${member.badge.color}`} />
              </div>
              <Badge variant="outline" className="mt-1 text-xs">
                {member.role}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
