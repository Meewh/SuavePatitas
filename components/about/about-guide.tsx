"use client"

import { BookOpen, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"

const guideSteps = [
  { title: "Únete al Discord", description: "Conecta con la comunidad en nuestro servidor", href: "#" },
  { title: "Preséntate", description: "Cuéntanos sobre ti en el canal de presentaciones", href: "#" },
  { title: "Explora las Guías", description: "Encuentra información útil para empezar", href: "/guides" },
  { title: "Participa en Eventos", description: "Únete a las actividades de la hermandad", href: "/events" },
  { title: "Personaliza tu Perfil", description: "Configura tus preferencias", href: "/profile" },
]

export function AboutGuide() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          {t("about.guide")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {guideSteps.map((step, index) => (
          <Link
            key={index}
            href={step.href}
            className="flex items-center justify-between rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {index + 1}
              </span>
              <div>
                <p className="font-medium">{step.title}</p>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
