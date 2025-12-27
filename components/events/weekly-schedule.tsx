"use client"

import { Clock, Repeat } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"

const weeklyEvents = [
  { day: "Lunes", time: "22:00", name: "Farming Party", type: "Social" },
  { day: "Martes", time: "21:00", name: "Mazmorras Diarias", type: "PvE" },
  { day: "Miércoles", time: "21:00", name: "Práctica PvP", type: "PvP" },
  { day: "Jueves", time: "21:00", name: "Mazmorras Diarias", type: "PvE" },
  { day: "Viernes", time: "22:00", name: "Noche de Cine", type: "Social" },
  { day: "Sábado", time: "21:00", name: "Raid Semanal", type: "Raid" },
  { day: "Domingo", time: "20:00", name: "Torneo PvP", type: "PvP" },
]

export function WeeklySchedule() {
  const { t } = useLanguage()

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Raid":
        return "bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30"
      case "PvP":
        return "bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30"
      case "PvE":
        return "bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30"
      default:
        return "bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Repeat className="h-5 w-5 text-primary" />
          {t("events.weekly")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {weeklyEvents.map((event, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted"
          >
            <div className="space-y-1">
              <p className="font-medium">{event.name}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{event.day}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {event.time}
                </span>
              </div>
            </div>
            <Badge variant="outline" className={getTypeColor(event.type)}>
              {event.type}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
