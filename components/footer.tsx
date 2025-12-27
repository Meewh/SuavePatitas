"use client"

import Link from "next/link"
import { Cat, Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <Cat className="h-4 w-4 text-primary" />
            </div>
            <span className="font-semibold">Soft Kitty Paws</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <Link href="/about" className="transition-colors hover:text-primary">
              {t("nav.about")}
            </Link>
            <Link href="/contact" className="transition-colors hover:text-primary">
              {t("nav.contact")}
            </Link>
            <a
              href="https://discord.gg/softkittypaws"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              Discord
            </a>
          </nav>

          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="h-3 w-3 fill-primary text-primary" /> for Where Winds Meet
          </p>
        </div>
      </div>
    </footer>
  )
}
