"use client"

import Link from "next/link"
import { Calendar, ChevronRight, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

const upcomingEvents = [
  {
    name: "Raid Semanal",
    date: "Sábado 21:00",
    participants: 12,
    type: "PvE",
  },
  {
    name: "Torneo PvP",
    date: "Domingo 20:00",
    participants: 8,
    type: "PvP",
  },
  {
    name: "Farming Party",
    date: "Lunes 22:00",
    participants: 6,
    type: "Social",
  },
]

export function UpcomingEventsSection() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          {t("home.upcomingEvents")}
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/events" className="gap-1">
            {t("common.viewAll")}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {upcomingEvents.map((event) => (
          <div
            key={event.name}
            className="flex items-center justify-between rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted"
          >
            <div className="space-y-1">
              <p className="font-medium">{event.name}</p>
              <p className="text-sm text-muted-foreground">{event.date}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={event.type === "PvE" ? "default" : event.type === "PvP" ? "destructive" : "secondary"}>
                {event.type}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                {event.participants}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
