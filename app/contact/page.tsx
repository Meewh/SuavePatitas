import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { SuggestionBox } from "@/components/contact/suggestion-box"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Contacto</h1>
            <p className="mt-2 text-muted-foreground">Ponte en contacto con nosotros o envía tus sugerencias</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <ContactForm />
              <SuggestionBox />
            </div>
            <div>
              <ContactInfo />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
