"use client"

import Link from "next/link"
import { BookOpen, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

const guides = [
  { title: "Combate Básico", level: "beginner" },
  { title: "Builds PvE", level: "intermediate" },
]

export function GuidesPreviewSection() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <BookOpen className="h-4 w-4 text-primary" />
          {t("home.recommendedGuides")}
        </CardTitle>
        <Button variant="ghost" size="sm" className="h-7 px-2" asChild>
          <Link href="/guides">
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-2">
        {guides.map((guide) => (
          <Link
            key={guide.title}
            href="/guides"
            className="flex items-center justify-between rounded-lg bg-muted/50 p-2 transition-colors hover:bg-muted"
          >
            <span className="text-sm font-medium">{guide.title}</span>
            <Badge variant="outline" className="text-xs">
              {t(`guides.${guide.level}`)}
            </Badge>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
