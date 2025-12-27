"use client"

import { Cat, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CatDecoration } from "@/components/cat-decoration"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
      {/* Decorative elements */}
      <CatDecoration variant="paw" className="absolute left-10 top-20 h-12 w-12 opacity-30" />
      <CatDecoration variant="paw" className="absolute right-20 top-32 h-8 w-8 rotate-12 opacity-20" />
      <CatDecoration variant="paw" className="absolute bottom-20 left-1/4 h-10 w-10 -rotate-12 opacity-25" />
      <CatDecoration variant="ears" className="absolute right-10 top-40 opacity-20" />

      <div className="container mx-auto px-4 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 ring-4 ring-primary/20 md:h-28 md:w-28">
          <Cat className="h-10 w-10 text-primary md:h-14 md:w-14" />
        </div>

        <h1 className="mt-8 text-balance text-4xl font-bold tracking-tight md:text-6xl">
          {t("home.welcome")}{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Soft Kitty Paws</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
          {t("home.subtitle")}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="gap-2 px-8" asChild>
            <a href="https://discord.gg/hyNw74xbNJ" target="_blank" rel="noopener noreferrer">
              <Sparkles className="h-4 w-4" />
              {t("home.joinDiscord")}
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
