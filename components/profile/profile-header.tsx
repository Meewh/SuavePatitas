"use client"

import { useState } from "react"
import { Edit2, Check, X, Camera } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useLanguage } from "@/lib/language-context"
import { CatDecoration } from "@/components/cat-decoration"

const avatarOptions = [
  "/anime-girl-cat-ears.jpg",
  "/anime-boy-warrior.jpg",
  "/anime-character-sword.jpg",
  "/anime-mage-character.jpg",
  "/anime-archer-character.jpg",
  "/anime-ninja-character.jpg",
  "/anime-fighter-character.jpg",
  "/anime-healer-character.jpg",
]

export function ProfileHeader() {
  const { t } = useLanguage()
  const [isEditing, setIsEditing] = useState(false)
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false)
  const [profile, setProfile] = useState({
    name: "LunaFelina",
    avatar: "/anime-girl-cat-ears.jpg",
    title: "Guardiana de la Hermandad",
  })
  const [editedName, setEditedName] = useState(profile.name)

  const handleSave = () => {
    setProfile((prev) => ({ ...prev, name: editedName }))
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedName(profile.name)
    setIsEditing(false)
  }

  const handleSelectAvatar = (avatar: string) => {
    setProfile((prev) => ({ ...prev, avatar }))
    setIsAvatarDialogOpen(false)
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          {/* Avatar with edit button */}
          <div className="relative">
            <Avatar className="h-28 w-28 ring-4 ring-primary/20">
              <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
              <AvatarFallback>{profile.name[0]}</AvatarFallback>
            </Avatar>
            <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full shadow-lg"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Seleccionar Avatar</DialogTitle>
                  <DialogDescription>Elige un avatar de la galería</DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-4 gap-3">
                  {avatarOptions.map((avatar) => (
                    <button
                      key={avatar}
                      onClick={() => handleSelectAvatar(avatar)}
                      className="relative overflow-hidden rounded-lg ring-2 ring-transparent transition-all hover:ring-primary focus:outline-none focus:ring-primary"
                    >
                      <img
                        src={avatar || "/placeholder.svg"}
                        alt="Avatar option"
                        className="aspect-square w-full object-cover"
                      />
                      {profile.avatar === avatar && (
                        <div className="absolute inset-0 flex items-center justify-center bg-primary/50">
                          <Check className="h-6 w-6 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center sm:text-left">
            {isEditing ? (
              <div className="flex items-center gap-2">
                <Input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="max-w-xs text-xl font-bold"
                  autoFocus
                />
                <Button size="icon" variant="ghost" onClick={handleSave}>
                  <Check className="h-4 w-4 text-green-500" />
                </Button>
                <Button size="icon" variant="ghost" onClick={handleCancel}>
                  <X className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <h1 className="text-2xl font-bold">{profile.name}</h1>
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setIsEditing(true)}>
                  <Edit2 className="h-4 w-4" />
                </Button>
              </div>
            )}

            <p className="mt-1 text-muted-foreground">{profile.title}</p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <Badge variant="secondary" className="gap-1">
                <CatDecoration variant="paw" className="h-3 w-3 fill-primary" />
                Miembro Activo
              </Badge>
              <Badge variant="outline">Top 10 Ranking</Badge>
              <Badge variant="outline">Veterano</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
