"use client"

import { Shield, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

const rules = [
  "Respeta a todos los miembros sin importar su nivel o experiencia",
  "Mantén una actitud positiva y constructiva en todas las interacciones",
  "No se tolera el acoso, discriminación o comportamiento tóxico",
  "Participa activamente pero sin presionar a otros",
  "Cuida el lenguaje en los canales públicos",
  "Reporta cualquier problema a los moderadores",
  "Diviértete y ayuda a otros a divertirse también",
]

export function AboutRules() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          {t("about.rules")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {rules.map((rule, index) => (
            <div key={index} className="flex items-start gap-3 rounded-lg bg-muted/50 p-3">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20">
                <Check className="h-3 w-3 text-primary" />
              </div>
              <p className="text-sm">{rule}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
