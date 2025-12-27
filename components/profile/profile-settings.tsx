"use client"

import { useState } from "react"
import { Settings, Save } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useLanguage } from "@/lib/language-context"

export function ProfileSettings() {
  const { t } = useLanguage()
  const [settings, setSettings] = useState({
    preferredContent: "pve",
    guideLevel: "intermediate",
    notifyEvents: true,
    notifyMovies: true,
    showInRanking: true,
  })

  const handleSave = () => {
    // Here you would save to backend
    console.log("Saving settings:", settings)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          Preferencias
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Content Preference */}
        <div className="space-y-2">
          <Label>Contenido Preferido</Label>
          <Select
            value={settings.preferredContent}
            onValueChange={(value) => setSettings((prev) => ({ ...prev, preferredContent: value }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pve">PvE (Mazmorras/Raids)</SelectItem>
              <SelectItem value="pvp">PvP (Jugador vs Jugador)</SelectItem>
              <SelectItem value="both">Ambos</SelectItem>
              <SelectItem value="social">Social / Casual</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Guide Level */}
        <div className="space-y-2">
          <Label>Nivel de Guías</Label>
          <Select
            value={settings.guideLevel}
            onValueChange={(value) => setSettings((prev) => ({ ...prev, guideLevel: value }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">{t("guides.beginner")}</SelectItem>
              <SelectItem value="intermediate">{t("guides.intermediate")}</SelectItem>
              <SelectItem value="advanced">{t("guides.advanced")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Notifications */}
        <div className="space-y-4">
          <Label>Notificaciones</Label>

          <div className="flex items-center justify-between">
            <span className="text-sm">Eventos de la Hermandad</span>
            <Switch
              checked={settings.notifyEvents}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, notifyEvents: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Votaciones de Pelis</span>
            <Switch
              checked={settings.notifyMovies}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, notifyMovies: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Aparecer en Ranking</span>
            <Switch
              checked={settings.showInRanking}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, showInRanking: checked }))}
            />
          </div>
        </div>

        <Button onClick={handleSave} className="w-full gap-2">
          <Save className="h-4 w-4" />
          {t("common.save")}
        </Button>
      </CardContent>
    </Card>
  )
}
