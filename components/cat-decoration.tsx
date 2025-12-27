"use client"

import { cn } from "@/lib/utils"

interface CatDecorationProps {
  className?: string
  variant?: "paw" | "ears" | "whiskers"
}

export function CatDecoration({ className, variant = "paw" }: CatDecorationProps) {
  if (variant === "paw") {
    return (
      <svg viewBox="0 0 100 100" className={cn("h-6 w-6 fill-primary/20", className)} aria-hidden="true">
        <circle cx="50" cy="65" r="25" />
        <circle cx="25" cy="35" r="12" />
        <circle cx="50" cy="25" r="12" />
        <circle cx="75" cy="35" r="12" />
      </svg>
    )
  }

  if (variant === "ears") {
    return (
      <svg viewBox="0 0 100 50" className={cn("h-4 w-8 fill-primary/20", className)} aria-hidden="true">
        <polygon points="10,50 25,5 40,50" />
        <polygon points="60,50 75,5 90,50" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 100 40"
      className={cn("h-3 w-8 stroke-primary/30", className)}
      fill="none"
      strokeWidth="3"
      aria-hidden="true"
    >
      <path d="M5,20 Q25,10 45,20" />
      <path d="M5,25 Q25,35 45,25" />
      <path d="M55,20 Q75,10 95,20" />
      <path d="M55,25 Q75,35 95,25" />
    </svg>
  )
}
