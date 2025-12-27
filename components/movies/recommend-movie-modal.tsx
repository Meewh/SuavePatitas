"use client"

import { useState } from "react"
import { Film, Tv, Clapperboard } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useMoviesStore } from "@/lib/movies-store"
import { useLanguage } from "@/lib/language-context"

export function RecommendMovieModal() {
  const { isRecommendModalOpen, closeRecommendModal } = useMoviesStore()
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    title: "",
    year: "",
    type: "",
    genre: "",
    description: "",
  })

  const handleSubmit = () => {
    // Here you would send the data to your backend
    console.log("Recommending:", formData)
    closeRecommendModal()
    setFormData({ title: "", year: "", type: "", genre: "", description: "" })
  }

  return (
    <Dialog open={isRecommendModalOpen} onOpenChange={closeRecommendModal}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Recomendar Contenido</DialogTitle>
          <DialogDescription>Comparte una película, serie o anime con la hermandad</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              placeholder="Nombre del contenido"
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="year">Año</Label>
              <Input
                id="year"
                placeholder="2024"
                value={formData.year}
                onChange={(e) => setFormData((prev) => ({ ...prev, year: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Tipo</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="movie">
                    <div className="flex items-center gap-2">
                      <Film className="h-4 w-4" />
                      Película
                    </div>
                  </SelectItem>
                  <SelectItem value="series">
                    <div className="flex items-center gap-2">
                      <Tv className="h-4 w-4" />
                      Serie
                    </div>
                  </SelectItem>
                  <SelectItem value="anime">
                    <div className="flex items-center gap-2">
                      <Clapperboard className="h-4 w-4" />
                      Anime
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="genre">Género</Label>
            <Input
              id="genre"
              placeholder="Acción, Drama, etc."
              value={formData.genre}
              onChange={(e) => setFormData((prev) => ({ ...prev, genre: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción breve</Label>
            <Textarea
              id="description"
              placeholder="¿De qué trata?"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={closeRecommendModal}>
            {t("common.cancel")}
          </Button>
          <Button onClick={handleSubmit} disabled={!formData.title || !formData.type}>
            Recomendar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
