"use client"

import { useState } from "react"
import { Calendar, Clock, Users, Sword, Shield, HelpCircle, Check } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useEventsStore } from "@/lib/events-store"
import { useLanguage } from "@/lib/language-context"

export function EventModal() {
  const { selectedEvent, isOpen, closeEvent } = useEventsStore()
  const { t } = useLanguage()
  const [selectedRole, setSelectedRole] = useState("")
  const [selectedWeapon, setSelectedWeapon] = useState("")
  const [knowsContent, setKnowsContent] = useState<string>("")
  const [isJoined, setIsJoined] = useState(false)

  if (!selectedEvent) return null

  const handleJoin = () => {
    setIsJoined(true)
    // Here you would send the data to your backend
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Raid":
        return "bg-purple-500 text-white"
      case "PvP":
        return "bg-red-500 text-white"
      case "PvE":
        return "bg-green-500 text-white"
      default:
        return "bg-blue-500 text-white"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={closeEvent}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge className={getTypeColor(selectedEvent.type)}>{selectedEvent.type}</Badge>
            <DialogTitle>{selectedEvent.name}</DialogTitle>
          </div>
          <DialogDescription>{selectedEvent.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Event Info */}
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>
                {selectedEvent.date.toLocaleDateString("es-ES", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{selectedEvent.time}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>
                {selectedEvent.participants}/{selectedEvent.maxParticipants}
              </span>
            </div>
          </div>

          {!isJoined ? (
            <>
              {/* Role Selection */}
              <div className="space-y-2">
                <Label>{t("events.selectRole")}</Label>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un rol..." />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedEvent.roles.map((role) => (
                      <SelectItem key={role} value={role}>
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          {role}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Weapon Selection */}
              <div className="space-y-2">
                <Label>{t("events.selectWeapon")}</Label>
                <Select value={selectedWeapon} onValueChange={setSelectedWeapon}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un arma..." />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedEvent.weapons.map((weapon) => (
                      <SelectItem key={weapon} value={weapon}>
                        <div className="flex items-center gap-2">
                          <Sword className="h-4 w-4" />
                          {weapon}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Content Knowledge */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  {t("events.knowContent")}
                </Label>
                <RadioGroup value={knowsContent} onValueChange={setKnowsContent} className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes" className="cursor-pointer">
                      {t("common.yes")}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="cursor-pointer">
                      {t("common.no")}
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </>
          ) : (
            <div className="rounded-lg bg-green-500/10 p-4 text-center">
              <Check className="mx-auto mb-2 h-8 w-8 text-green-500" />
              <p className="font-medium text-green-700 dark:text-green-300">Te has unido al evento</p>
              <p className="text-sm text-muted-foreground">
                Rol: {selectedRole} | Arma: {selectedWeapon}
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          {!isJoined ? (
            <>
              <Button variant="outline" onClick={closeEvent}>
                {t("common.cancel")}
              </Button>
              <Button onClick={handleJoin} disabled={!selectedRole || !selectedWeapon || !knowsContent}>
                {t("events.join")}
              </Button>
            </>
          ) : (
            <Button onClick={closeEvent}>Cerrar</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
