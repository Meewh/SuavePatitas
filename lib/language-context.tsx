"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "es" | "pt" | "en"

type Translations = {
  [key: string]: {
    es: string
    pt: string
    en: string
  }
}

export const translations: Translations = {
  // Navigation
  "nav.home": { es: "Inicio", pt: "Início", en: "Home" },
  "nav.events": { es: "Eventos", pt: "Eventos", en: "Events" },
  "nav.ranking": { es: "Ranking", pt: "Ranking", en: "Ranking" },
  "nav.guides": { es: "Guías", pt: "Guias", en: "Guides" },
  "nav.movies": { es: "Pelis y Series", pt: "Filmes e Séries", en: "Movies & Shows" },
  "nav.profile": { es: "Perfil", pt: "Perfil", en: "Profile" },
  "nav.about": { es: "Sobre Nosotros", pt: "Sobre Nós", en: "About Us" },
  "nav.contact": { es: "Contacto", pt: "Contato", en: "Contact" },

  // Home page
  "home.welcome": { es: "Bienvenido a", pt: "Bem-vindo a", en: "Welcome to" },
  "home.subtitle": {
    es: "Una hermandad acogedora para jugadores de Where Winds Meet",
    pt: "Uma guilda acolhedora para jogadores de Where Winds Meet",
    en: "A cozy guild for Where Winds Meet players",
  },
  "home.joinDiscord": { es: "Únete al Discord", pt: "Entre no Discord", en: "Join Discord" },
  "home.topPlayers": { es: "Top Jugadores", pt: "Top Jogadores", en: "Top Players" },
  "home.upcomingEvents": { es: "Próximos Eventos", pt: "Próximos Eventos", en: "Upcoming Events" },
  "home.recommendedGuides": { es: "Guías Recomendadas", pt: "Guias Recomendados", en: "Recommended Guides" },
  "home.topMovie": { es: "Película Más Votada", pt: "Filme Mais Votado", en: "Top Voted Movie" },
  "home.aboutGuild": { es: "Sobre la Hermandad", pt: "Sobre a Guilda", en: "About the Guild" },
  "home.server": { es: "Servidor", pt: "Servidor", en: "Server" },
  "home.focus": { es: "Enfoque", pt: "Foco", en: "Focus" },
  "home.schedule": { es: "Horarios", pt: "Horários", en: "Schedule" },

  // Events
  "events.title": { es: "Calendario de Eventos", pt: "Calendário de Eventos", en: "Event Calendar" },
  "events.join": { es: "Unirse", pt: "Participar", en: "Join" },
  "events.weekly": { es: "Horarios Semanales", pt: "Horários Semanais", en: "Weekly Schedule" },
  "events.selectRole": { es: "Seleccionar Rol", pt: "Selecionar Função", en: "Select Role" },
  "events.selectWeapon": { es: "Seleccionar Arma", pt: "Selecionar Arma", en: "Select Weapon" },
  "events.knowContent": { es: "¿Conoces el contenido?", pt: "Conhece o conteúdo?", en: "Know the content?" },

  // Ranking
  "ranking.title": { es: "Top 10 Jugadores", pt: "Top 10 Jogadores", en: "Top 10 Players" },
  "ranking.points": { es: "puntos", pt: "pontos", en: "points" },

  // Guides
  "guides.title": { es: "Centro de Guías", pt: "Central de Guias", en: "Guide Center" },
  "guides.beginner": { es: "Principiante", pt: "Iniciante", en: "Beginner" },
  "guides.intermediate": { es: "Intermedio", pt: "Intermediário", en: "Intermediate" },
  "guides.advanced": { es: "Avanzado", pt: "Avançado", en: "Advanced" },
  "guides.recommended": { es: "Recomendadas para ti", pt: "Recomendadas para você", en: "Recommended for you" },

  // Movies
  "movies.title": { es: "Pelis y Series", pt: "Filmes e Séries", en: "Movies & Shows" },
  "movies.recommend": { es: "Recomendar", pt: "Recomendar", en: "Recommend" },
  "movies.vote": { es: "Votar", pt: "Votar", en: "Vote" },
  "movies.favorites": { es: "Favoritos", pt: "Favoritos", en: "Favorites" },
  "movies.nextWatch": { es: "Próxima Proyección", pt: "Próxima Exibição", en: "Next Watch" },

  // Profile
  "profile.title": { es: "Mi Perfil", pt: "Meu Perfil", en: "My Profile" },
  "profile.level": { es: "Nivel", pt: "Nível", en: "Level" },
  "profile.class": { es: "Clase", pt: "Classe", en: "Class" },
  "profile.weapon": { es: "Arma", pt: "Arma", en: "Weapon" },
  "profile.mastery": { es: "Puntos de Maestría", pt: "Pontos de Maestria", en: "Mastery Points" },
  "profile.participation": { es: "Puntos de Participación", pt: "Pontos de Participação", en: "Participation Points" },
  "profile.edit": { es: "Editar Perfil", pt: "Editar Perfil", en: "Edit Profile" },

  // About
  "about.title": { es: "Sobre Nosotros", pt: "Sobre Nós", en: "About Us" },
  "about.history": { es: "Nuestra Historia", pt: "Nossa História", en: "Our History" },
  "about.values": { es: "Filosofía y Valores", pt: "Filosofia e Valores", en: "Philosophy & Values" },
  "about.howToJoin": { es: "Cómo Unirse", pt: "Como Entrar", en: "How to Join" },
  "about.rules": { es: "Reglas", pt: "Regras", en: "Rules" },
  "about.guide": { es: "Guía de la Página", pt: "Guia do Site", en: "Site Guide" },
  "about.team": { es: "Nuestro Equipo", pt: "Nossa Equipe", en: "Our Team" },

  // Contact
  "contact.title": { es: "Contacto", pt: "Contato", en: "Contact" },
  "contact.suggestions": { es: "Caja de Sugerencias", pt: "Caixa de Sugestões", en: "Suggestion Box" },
  "contact.report": { es: "Reportar Bug", pt: "Reportar Bug", en: "Report Bug" },
  "contact.send": { es: "Enviar", pt: "Enviar", en: "Send" },

  // Common
  "common.loading": { es: "Cargando...", pt: "Carregando...", en: "Loading..." },
  "common.save": { es: "Guardar", pt: "Salvar", en: "Save" },
  "common.cancel": { es: "Cancelar", pt: "Cancelar", en: "Cancel" },
  "common.yes": { es: "Sí", pt: "Sim", en: "Yes" },
  "common.no": { es: "No", pt: "Não", en: "No" },
  "common.viewAll": { es: "Ver Todo", pt: "Ver Tudo", en: "View All" },
}

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es")

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && ["es", "pt", "en"].includes(saved)) {
      setLanguage(saved)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[key]?.[language] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
