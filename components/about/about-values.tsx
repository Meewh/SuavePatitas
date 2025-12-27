"use client"

import { Heart, Users, Gamepad2, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

const values = [
  {
    icon: Heart,
    title: "Comunidad Acogedora",
    description: "Creamos un espacio seguro y amigable donde todos son bienvenidos.",
  },
  {
    icon: Users,
    title: "Trabajo en Equipo",
    description: "Juntos somos más fuertes. Nos apoyamos mutuamente en todo momento.",
  },
  {
    icon: Gamepad2,
    title: "Diversión Primero",
    description: "El juego debe ser divertido. Sin presiones, sin toxicidad.",
  },
  {
    icon: MessageCircle,
    title: "Comunicación Abierta",
    description: "Valoramos las opiniones de todos y fomentamos el diálogo constructivo.",
  },
]

export function AboutValues() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-primary" />
          {t("about.values")}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        {values.map((value, index) => (
          <div key={index} className="rounded-lg bg-muted/50 p-4">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <value.icon className="h-5 w-5 text-primary" />
            </div>
            <h4 className="font-semibold">{value.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{value.description}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
