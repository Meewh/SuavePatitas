import { create } from "zustand"
import type { GameEvent } from "@/components/events/events-calendar"

interface EventsStore {
  selectedEvent: GameEvent | null
  isOpen: boolean
  openEvent: (event: GameEvent) => void
  closeEvent: () => void
}

export const useEventsStore = create<EventsStore>((set) => ({
  selectedEvent: null,
  isOpen: false,
  openEvent: (event) => set({ selectedEvent: event, isOpen: true }),
  closeEvent: () => set({ isOpen: false, selectedEvent: null }),
}))
