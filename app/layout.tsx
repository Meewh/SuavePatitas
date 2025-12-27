import type React from "react"
import type { Metadata, Viewport } from "next"
import { Nunito } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/lib/language-context"
import "./globals.css"

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" })

export const metadata: Metadata = {
  title: "Soft Kitty Paws | Where Winds Meet Guild",
  description:
    "Welcome to Soft Kitty Paws - A friendly and fun gaming guild for Where Winds Meet. Join our community for events, guides, and more!",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/paw.png", media: "(prefers-color-scheme: light)" },
      { url: "/paw.png", media: "(prefers-color-scheme: dark)" },
      { url: "/paw.png", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf6f0" },
    { media: "(prefers-color-scheme: dark)", color: "#2d2640" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${nunito.className} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
