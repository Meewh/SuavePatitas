"use client"

import { useState } from "react"
import { BookOpen, Clock, Users, ChevronRight, Search } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

interface Guide {
  id: string
  title: string
  description: string
  level: "beginner" | "intermediate" | "advanced"
  readTime: string
  views: number
  category: string
}

const guides: Guide[] = [
  {
    id: "1",
    title: "Primeros Pasos en Where Winds Meet",
    description: "Aprende los conceptos básicos del juego, controles y mecánicas fundamentales.",
    level: "beginner",
    readTime: "10 min",
    views: 1250,
    category: "Básicos",
  },
  {
    id: "2",
    title: "Sistema de Combate Básico",
    description: "Domina los fundamentos del combate: ataques, defensas y combos básicos.",
    level: "beginner",
    readTime: "15 min",
    views: 980,
    category: "Combate",
  },
  {
    id: "3",
    title: "Guía de Clases y Armas",
    description: "Descubre todas las clases disponibles y elige la que mejor se adapte a tu estilo.",
    level: "beginner",
    readTime: "20 min",
    views: 1520,
    category: "Clases",
  },
  {
    id: "4",
    title: "Builds PvE Efectivas",
    description: "Optimiza tu personaje para contenido PvE con estas builds probadas.",
    level: "intermediate",
    readTime: "25 min",
    views: 780,
    category: "Builds",
  },
  {
    id: "5",
    title: "Estrategias de Mazmorra",
    description: "Tácticas y roles para completar mazmorras de forma eficiente.",
    level: "intermediate",
    readTime: "18 min",
    views: 650,
    category: "PvE",
  },
  {
    id: "6",
    title: "Introducción al PvP",
    description: "Conceptos básicos para empezar en el modo jugador contra jugador.",
    level: "intermediate",
    readTime: "20 min",
    views: 540,
    category: "PvP",
  },
  {
    id: "7",
    title: "Combos Avanzados",
    description: "Domina los combos más complejos para maximizar tu daño.",
    level: "advanced",
    readTime: "30 min",
    views: 420,
    category: "Combate",
  },
  {
    id: "8",
    title: "Meta Builds PvP",
    description: "Las mejores builds para competir al más alto nivel en PvP.",
    level: "advanced",
    readTime: "35 min",
    views: 380,
    category: "PvP",
  },
  {
    id: "9",
    title: "Guía de Raids",
    description: "Estrategias detalladas para los raids más difíciles del juego.",
    level: "advanced",
    readTime: "40 min",
    views: 290,
    category: "PvE",
  },
]

const levelColors = {
  beginner: "bg-green-500/10 text-green-700 dark:text-green-300 border-green-500/30",
  intermediate: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-300 border-yellow-500/30",
  advanced: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30",
}

export function GuidesList() {
  const { t } = useLanguage()
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredGuides = guides.filter((guide) => {
    const matchesSearch =
      guide.title.toLowerCase().includes(search.toLowerCase()) ||
      guide.description.toLowerCase().includes(search.toLowerCase())
    const matchesLevel = activeTab === "all" || guide.level === activeTab
    return matchesSearch && matchesLevel
  })

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar guías..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Level Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">Todas</TabsTrigger>
          <TabsTrigger value="beginner">{t("guides.beginner")}</TabsTrigger>
          <TabsTrigger value="intermediate">{t("guides.intermediate")}</TabsTrigger>
          <TabsTrigger value="advanced">{t("guides.advanced")}</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="grid gap-4">
            {filteredGuides.map((guide) => (
              <Card key={guide.id} className="transition-all hover:shadow-md">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold">{guide.title}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{guide.description}</p>
                      </div>
                      <Badge variant="outline" className={cn("shrink-0", levelColors[guide.level])}>
                        {t(`guides.${guide.level}`)}
                      </Badge>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {guide.readTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {guide.views.toLocaleString()} vistas
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {guide.category}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1">
                        Leer
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredGuides.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">No se encontraron guías con esos criterios</div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
