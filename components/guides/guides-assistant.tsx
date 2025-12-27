"use client"

import { useState } from "react"
import { Sparkles, CheckCircle2, Circle, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CatDecoration } from "@/components/cat-decoration"
import { cn } from "@/lib/utils"

interface Question {
  id: string
  text: string
  options: { value: string; label: string }[]
}

const questions: Question[] = [
  {
    id: "experience",
    text: "¿Cuánto tiempo llevas jugando?",
    options: [
      { value: "new", label: "Acabo de empezar" },
      { value: "some", label: "Unas semanas" },
      { value: "months", label: "Varios meses" },
    ],
  },
  {
    id: "content",
    text: "¿Qué contenido te interesa más?",
    options: [
      { value: "pve", label: "PvE (Mazmorras/Raids)" },
      { value: "pvp", label: "PvP (Jugador vs Jugador)" },
      { value: "both", label: "Ambos por igual" },
    ],
  },
  {
    id: "mechanics",
    text: "¿Dominas el sistema de combos?",
    options: [
      { value: "no", label: "Todavía no" },
      { value: "basic", label: "Los básicos sí" },
      { value: "yes", label: "Sí, completamente" },
    ],
  },
]

export function GuidesAssistant() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)

  const progress = ((currentQuestion + (showResults ? 1 : 0)) / questions.length) * 100

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      setShowResults(true)
    }
  }

  const resetAssistant = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Asistente de Guías
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={progress} className="h-2" />

        {!showResults ? (
          <>
            <div className="space-y-3">
              <p className="text-sm font-medium">{questions[currentQuestion].text}</p>
              {questions[currentQuestion].options.map((option) => (
                <Button
                  key={option.value}
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => handleAnswer(questions[currentQuestion].id, option.value)}
                >
                  <Circle className="mr-2 h-4 w-4" />
                  {option.label}
                </Button>
              ))}
            </div>
            <div className="flex justify-center gap-1 pt-2">
              {questions.map((_, idx) => (
                <div
                  key={idx}
                  className={cn("h-2 w-2 rounded-full", idx <= currentQuestion ? "bg-primary" : "bg-muted")}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold">Análisis Completo</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Basado en tus respuestas, te recomendamos guías de nivel{" "}
                <span className="font-medium text-primary">
                  {answers.experience === "new"
                    ? "Principiante"
                    : answers.mechanics === "yes"
                      ? "Avanzado"
                      : "Intermedio"}
                </span>
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <CatDecoration variant="paw" className="h-5 w-5 fill-primary/50" />
              <span className="text-sm text-muted-foreground">Ver recomendaciones abajo</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <Button variant="outline" size="sm" onClick={resetAssistant}>
              Volver a empezar
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
