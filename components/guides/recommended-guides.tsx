"use client"

import { Lightbulb, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"

const recommended = [
  { title: "Sistema de Combate Básico", level: "beginner", category: "Combate" },
  { title: "Guía de Clases y Armas", level: "beginner", category: "Clases" },
  { title: "Builds PvE Efectivas", level: "intermediate", category: "Builds" },
]

export function RecommendedGuides() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Lightbulb className="h-5 w-5 text-primary" />
          {t("guides.recommended")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {recommended.map((guide, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-lg bg-muted/50 p-3 transition-colors hover:bg-muted"
          >
            <div className="min-w-0">
              <p className="truncate font-medium">{guide.title}</p>
              <div className="mt-1 flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {t(`guides.${guide.level}`)}
                </Badge>
                <span className="text-xs text-muted-foreground">{guide.category}</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="shrink-0">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
