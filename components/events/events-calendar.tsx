"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"
import { useEventsStore } from "@/lib/events-store"

const daysOfWeek = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

export type GameEvent = {
  id: string
  name: string
  description: string
  date: Date
  time: string
  type: "PvE" | "PvP" | "Social" | "Raid"
  participants: number
  maxParticipants: number
  roles: string[]
  weapons: string[]
}

const sampleEvents: GameEvent[] = [
  {
    id: "1",
    name: "Raid del Dragón",
    description: "Enfrentaremos al Dragón Ancestral. Se requiere nivel 50+.",
    date: new Date(2025, 0, 28),
    time: "21:00",
    type: "Raid",
    participants: 8,
    maxParticipants: 12,
    roles: ["Tank", "DPS", "Healer", "Support"],
    weapons: ["Espada", "Arco", "Bastón", "Lanza"],
  },
  {
    id: "2",
    name: "Torneo PvP Semanal",
    description: "Torneo 1v1 con premios para los 3 primeros.",
    date: new Date(2025, 0, 29),
    time: "20:00",
    type: "PvP",
    participants: 12,
    maxParticipants: 16,
    roles: ["Luchador"],
    weapons: ["Libre"],
  },
  {
    id: "3",
    name: "Farming de Materiales",
    description: "Sesión grupal de recolección de materiales raros.",
    date: new Date(2025, 0, 30),
    time: "22:00",
    type: "Social",
    participants: 4,
    maxParticipants: 10,
    roles: ["Cualquiera"],
    weapons: ["Cualquiera"],
  },
]

export function EventsCalendar() {
  const { t } = useLanguage()
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1))
  const { openEvent } = useEventsStore()

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const startingDay = firstDayOfMonth.getDay()
  const totalDays = lastDayOfMonth.getDate()

  const days: (number | null)[] = []
  for (let i = 0; i < startingDay; i++) {
    days.push(null)
  }
  for (let i = 1; i <= totalDays; i++) {
    days.push(i)
  }

  const getEventsForDay = (day: number) => {
    return sampleEvents.filter((event) => {
      const eventDate = event.date
      return eventDate.getDate() === day && eventDate.getMonth() === month && eventDate.getFullYear() === year
    })
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Raid":
        return "bg-purple-500/20 text-purple-700 dark:text-purple-300"
      case "PvP":
        return "bg-red-500/20 text-red-700 dark:text-red-300"
      case "PvE":
        return "bg-green-500/20 text-green-700 dark:text-green-300"
      default:
        return "bg-blue-500/20 text-blue-700 dark:text-blue-300"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>
            {monthNames[month]} {year}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Days header */}
        <div className="mb-2 grid grid-cols-7 gap-1">
          {daysOfWeek.map((day) => (
            <div key={day} className="py-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            const dayEvents = day ? getEventsForDay(day) : []
            const isToday = day === new Date().getDate() && month === new Date().getMonth()

            return (
              <div
                key={index}
                className={cn(
                  "min-h-24 rounded-lg border border-transparent p-1 transition-colors",
                  day && "hover:border-primary/30 hover:bg-muted/50",
                  isToday && "bg-primary/5 ring-1 ring-primary/30",
                )}
              >
                {day && (
                  <>
                    <span className={cn("mb-1 block text-sm font-medium", isToday && "text-primary")}>{day}</span>
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map((event) => (
                        <button
                          key={event.id}
                          onClick={() => openEvent(event)}
                          className={cn(
                            "w-full truncate rounded px-1 py-0.5 text-left text-xs font-medium transition-opacity hover:opacity-80",
                            getTypeColor(event.type),
                          )}
                        >
                          {event.name}
                        </button>
                      ))}
                      {dayEvents.length > 2 && (
                        <span className="text-xs text-muted-foreground">+{dayEvents.length - 2} más</span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded bg-purple-500/30" />
            <span className="text-xs text-muted-foreground">Raid</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded bg-red-500/30" />
            <span className="text-xs text-muted-foreground">PvP</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded bg-green-500/30" />
            <span className="text-xs text-muted-foreground">PvE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded bg-blue-500/30" />
            <span className="text-xs text-muted-foreground">Social</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
