import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileStats } from "@/components/profile/profile-stats"
import { ProfileSettings } from "@/components/profile/profile-settings"
import { ProfileActivity } from "@/components/profile/profile-activity"

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <ProfileHeader />
              <ProfileStats />
              <ProfileActivity />
            </div>
            <div>
              <ProfileSettings />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
