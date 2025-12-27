"use client"

import { useState } from "react"
import { Lightbulb, Bug, Send, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/lib/language-context"

export function SuggestionBox() {
  const { t } = useLanguage()
  const [suggestion, setSuggestion] = useState("")
  const [bugReport, setBugReport] = useState("")
  const [submitted, setSubmitted] = useState<"suggestion" | "bug" | null>(null)

  const handleSubmitSuggestion = () => {
    console.log("Suggestion:", suggestion)
    setSubmitted("suggestion")
    setSuggestion("")
  }

  const handleSubmitBug = () => {
    console.log("Bug report:", bugReport)
    setSubmitted("bug")
    setBugReport("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          {t("contact.suggestions")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="suggestion">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="suggestion" className="gap-2">
              <Lightbulb className="h-4 w-4" />
              Ideas
            </TabsTrigger>
            <TabsTrigger value="bug" className="gap-2">
              <Bug className="h-4 w-4" />
              {t("contact.report")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="suggestion" className="space-y-4 pt-4">
            {submitted === "suggestion" ? (
              <div className="flex flex-col items-center py-6">
                <CheckCircle2 className="h-10 w-10 text-green-500" />
                <p className="mt-2 font-medium">Gracias por tu sugerencia</p>
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => setSubmitted(null)}>
                  Enviar otra
                </Button>
              </div>
            ) : (
              <>
                <Textarea
                  placeholder="¿Tienes una idea para mejorar la hermandad o la página? Compártela aquí..."
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  rows={4}
                />
                <Button onClick={handleSubmitSuggestion} disabled={!suggestion.trim()} className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Enviar Sugerencia
                </Button>
              </>
            )}
          </TabsContent>

          <TabsContent value="bug" className="space-y-4 pt-4">
            {submitted === "bug" ? (
              <div className="flex flex-col items-center py-6">
                <CheckCircle2 className="h-10 w-10 text-green-500" />
                <p className="mt-2 font-medium">Bug reportado</p>
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => setSubmitted(null)}>
                  Reportar otro
                </Button>
              </div>
            ) : (
              <>
                <Textarea
                  placeholder="Describe el bug que encontraste. Incluye los pasos para reproducirlo si es posible..."
                  value={bugReport}
                  onChange={(e) => setBugReport(e.target.value)}
                  rows={4}
                />
                <Button
                  onClick={handleSubmitBug}
                  disabled={!bugReport.trim()}
                  variant="destructive"
                  className="w-full gap-2"
                >
                  <Bug className="h-4 w-4" />
                  Reportar Bug
                </Button>
              </>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
