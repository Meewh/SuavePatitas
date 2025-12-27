import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { EventsCalendar } from "@/components/events/events-calendar"
import { WeeklySchedule } from "@/components/events/weekly-schedule"
import { EventModal } from "@/components/events/event-modal"

export default function EventsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Calendario de Eventos</h1>
            <p className="mt-2 text-muted-foreground">Explora y únete a los eventos de la hermandad</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <EventsCalendar />
            </div>
            <div>
              <WeeklySchedule />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <EventModal />
    </div>
  )
}
