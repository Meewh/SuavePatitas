"use client"

import { Calendar, Trophy, Film, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const recentActivity = [
  {
    type: "event",
    icon: Calendar,
    title: "Participaste en Raid del Dragón",
    date: "Hace 2 días",
    points: "+100",
  },
  {
    type: "ranking",
    icon: Trophy,
    title: "Subiste al puesto #1 del ranking",
    date: "Hace 3 días",
    points: null,
  },
  {
    type: "movie",
    icon: Film,
    title: "Votaste por Your Name",
    date: "Hace 4 días",
    points: "+10",
  },
  {
    type: "guide",
    icon: BookOpen,
    title: "Leíste Builds PvE Efectivas",
    date: "Hace 5 días",
    points: "+5",
  },
  {
    type: "event",
    icon: Calendar,
    title: "Te uniste al Torneo PvP",
    date: "Hace 1 semana",
    points: "+50",
  },
]

export function ProfileActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Actividad Reciente
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <activity.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.date}</p>
              </div>
              {activity.points && (
                <Badge variant="secondary" className="shrink-0 text-green-600">
                  {activity.points}
                </Badge>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
