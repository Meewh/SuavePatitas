"use client"

import { History, Calendar, Users, Trophy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

const milestones = [
  { icon: Calendar, date: "Octubre 2024", event: "Fundación de Soft Kitty Paws" },
  { icon: Users, date: "Noviembre 2024", event: "Primeros 20 miembros activos" },
  { icon: Trophy, date: "Diciembre 2024", event: "Primer raid completado" },
  { icon: Users, date: "Enero 2025", event: "Más de 50 miembros" },
]

export function AboutHistory() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5 text-primary" />
          {t("about.history")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">
          Soft Kitty Paws nació como un pequeño grupo de amigos que compartían su amor por los videojuegos y los
          gatitos. Lo que comenzó como charlas casuales en Discord se convirtió en una hermandad activa y acogedora.
        </p>

        <div className="mt-6 space-y-4">
          {milestones.map((milestone, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <milestone.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{milestone.date}</p>
                <p className="font-medium">{milestone.event}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
