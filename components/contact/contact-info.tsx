"use client"

import { MessageCircle, Mail, Globe, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const links = [
  {
    icon: MessageCircle,
    label: "Discord",
    value: "discord.gg/softkittypaws",
    href: "https://discord.gg/softkittypaws",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@softkittypaws.com",
    href: "mailto:contact@softkittypaws.com",
  },
  {
    icon: Globe,
    label: "Servidor",
    value: "Latam - Oeste",
    href: null,
  },
  {
    icon: Clock,
    label: "Horario Activo",
    value: "20:00 - 00:00 UTC-3",
    href: null,
  },
]

export function ContactInfo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Links Útiles</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {links.map((link, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <link.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted-foreground">{link.label}</p>
              {link.href ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-primary"
                >
                  {link.value}
                </a>
              ) : (
                <p className="font-medium">{link.value}</p>
              )}
            </div>
          </div>
        ))}

        <div className="pt-4">
          <Button className="w-full" asChild>
            <a href="https://discord.gg/softkittypaws" target="_blank" rel="noopener noreferrer">
              Únete al Discord
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
