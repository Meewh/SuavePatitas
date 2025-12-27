"use client"

import { Cat, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CatDecoration } from "@/components/cat-decoration"
import { useLanguage } from "@/lib/language-context"

export function AboutHero() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-16">
      <CatDecoration variant="paw" className="absolute left-10 top-16 h-10 w-10 opacity-20" />
      <CatDecoration variant="paw" className="absolute right-16 bottom-10 h-8 w-8 rotate-12 opacity-15" />

      <div className="container mx-auto px-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 ring-4 ring-primary/20">
          <Cat className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mt-6 text-3xl font-bold md:text-4xl">{t("about.title")}</h1>

        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Conoce más sobre Soft Kitty Paws, nuestra historia, valores y cómo formar parte de nuestra comunidad en Where
          Winds Meet.
        </p>

        <Button size="lg" className="mt-6 gap-2" asChild>
          <a href="https://discord.gg/hyNw74xbNJ" target="_blank" rel="noopener noreferrer">
            <Sparkles className="h-4 w-4" />
            Únete a Discord
          </a>
        </Button>
      </div>
    </section>
  )
}
