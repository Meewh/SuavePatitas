"use client"

import { Server, Target, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

export function GuildInfoSection() {
  const { t } = useLanguage()

  const infoItems = [
    {
      icon: Server,
      label: t("home.server"),
      value: "Latam",
    },
    {
      icon: Target,
      label: t("home.focus"),
      value: "PvE & PvP Casual",
    },
    {
      icon: Clock,
      label: t("home.schedule"),
      value: "17:00 - 00:00 UTC-3",
    },
  ]

  return (
    <section className="border-y border-border/50 bg-card/30">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {infoItems.map((item) => (
            <Card key={item.label} className="border-0 bg-transparent shadow-none">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="font-semibold">{item.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
