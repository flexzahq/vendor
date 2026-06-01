import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Clock, Hash, MapPin, Save } from 'lucide-react'
import { toast } from 'sonner'
import { useVendorProfile } from '@/contexts/VendorProfileContext'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { FormField } from '@/components/ui/FormField'
import { cn } from '@/lib/utils'
import type { DayAvailability, VendorProfile } from '@/types'

export default function EditProfile() {
  const navigate = useNavigate()
  const { profile, initials, saveProfile } = useVendorProfile()
  const [form, setForm] = useState<VendorProfile>(profile)

  const update = <K extends keyof VendorProfile>(key: K, value: VendorProfile[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const updateDay = (index: number, patch: Partial<DayAvailability>) => {
    setForm((prev) => ({
      ...prev,
      availability: prev.availability.map((d, i) =>
        i === index ? { ...d, ...patch } : d,
      ),
    }))
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      toast.error('Name is required')
      return
    }
    if (form.avgCheckupMinutes < 5 || form.avgCheckupMinutes > 120) {
      toast.error('Checkup time should be between 5 and 120 minutes')
      return
    }
    if (form.maxDailyTokens < 1 || form.maxDailyTokens > 500) {
      toast.error('Max daily tokens should be between 1 and 500')
      return
    }
    saveProfile(form)
    toast.success('Profile saved successfully')
    navigate(-1)
  }

  return (
    <div className="min-h-svh bg-background pb-12">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white shadow-sm transition-all hover:shadow-soft"
              aria-label="Go back"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl font-bold">Edit Profile</h1>
          </div>
          <Button type="submit" form="edit-profile-form" className="gap-2">
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save</span>
          </Button>
        </div>
      </header>

      <main className="page-container max-w-3xl">
        <form id="edit-profile-form" onSubmit={handleSave} className="space-y-8">
          <section className="flex flex-col items-center py-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground shadow-glow ring-4 ring-white">
              {initials}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Photo upload coming soon
            </p>
          </section>

          <section className="web-card space-y-4 p-6">
            <h2 className="font-bold">Personal details</h2>
            <FormField label="Full name">
              <Input
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                className="input-web"
              />
            </FormField>
            <FormField label="Email">
              <Input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className="input-web"
              />
            </FormField>
            <FormField label="Mobile number">
              <Input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                className="input-web"
              />
            </FormField>
            <FormField label="Clinic / practice address">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  className="input-web pl-10"
                  placeholder="Street, area, landmark"
                />
              </div>
            </FormField>
            <FormField label="City">
              <Input
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                className="input-web"
              />
            </FormField>
          </section>

          <section className="web-card space-y-4 p-6">
            <h2 className="font-bold">Practice settings</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Avg. checkup time (minutes)"
                hint="Used to estimate queue wait time for patients"
              >
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="number"
                    min={5}
                    max={120}
                    value={form.avgCheckupMinutes}
                    onChange={(e) =>
                      update('avgCheckupMinutes', Number(e.target.value) || 15)
                    }
                    className="input-web pl-10"
                  />
                </div>
              </FormField>
              <FormField
                label="Max tokens per day"
                hint="Booking stops after this limit"
              >
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="number"
                    min={1}
                    max={500}
                    value={form.maxDailyTokens}
                    onChange={(e) =>
                      update('maxDailyTokens', Number(e.target.value) || 50)
                    }
                    className="input-web pl-10"
                  />
                </div>
              </FormField>
            </div>
          </section>

          <section className="web-card space-y-4 p-6">
            <div>
              <h2 className="font-bold">Your availability</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                When patients can book tokens with you
              </p>
            </div>
            <div className="space-y-3">
              {form.availability.map((day, index) => (
                <div
                  key={day.day}
                  className={cn(
                    'rounded-xl border p-4 transition-colors',
                    day.enabled
                      ? 'border-border bg-secondary/30'
                      : 'border-dashed border-border/80 bg-transparent opacity-70',
                  )}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-semibold">{day.day}</span>
                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={day.enabled}
                        onChange={(e) =>
                          updateDay(index, { enabled: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      />
                      Available
                    </label>
                  </div>
                  {day.enabled && (
                    <div className="grid grid-cols-2 gap-3">
                      <FormField label="From">
                        <Input
                          value={day.start}
                          onChange={(e) =>
                            updateDay(index, { start: e.target.value })
                          }
                          className="input-web"
                          placeholder="10:00 AM"
                        />
                      </FormField>
                      <FormField label="To">
                        <Input
                          value={day.end}
                          onChange={(e) =>
                            updateDay(index, { end: e.target.value })
                          }
                          className="input-web"
                          placeholder="08:00 PM"
                        />
                      </FormField>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Save changes
          </Button>
        </form>
      </main>
    </div>
  )
}
