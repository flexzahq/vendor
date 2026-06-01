import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { toast } from 'sonner'
import { useBusinessProfile } from '@/contexts/BusinessProfileContext'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { FormField } from '@/components/ui/FormField'
import { cn } from '@/lib/utils'
import type { BusinessClinicProfile, DayAvailability } from '@/types'

type Tab = 'details' | 'timing'

export default function BusinessProfile() {
  const navigate = useNavigate()
  const { business, saveBusiness } = useBusinessProfile()
  const [form, setForm] = useState<BusinessClinicProfile>(business)
  const [tab, setTab] = useState<Tab>('details')

  const update = <K extends keyof BusinessClinicProfile>(
    key: K,
    value: BusinessClinicProfile[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const updateDay = (index: number, patch: Partial<DayAvailability>) => {
    setForm((prev) => ({
      ...prev,
      hours: prev.hours.map((d, i) => (i === index ? { ...d, ...patch } : d)),
    }))
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      toast.error('Business name is required')
      return
    }
    saveBusiness(form)
    toast.success('Business profile saved')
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
            <div>
              <h1 className="text-xl font-bold">Business Profile</h1>
              <p className="text-xs text-muted-foreground">Edit clinic details</p>
            </div>
          </div>
          <Button type="submit" form="business-profile-form" className="gap-2">
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save</span>
          </Button>
        </div>
      </header>

      <main className="page-container max-w-3xl">
        <form id="business-profile-form" onSubmit={handleSave} className="space-y-6">
          <section className="web-card space-y-4 p-6">
            <h2 className="font-bold">Clinic information</h2>
            <FormField label="Business name">
              <Input
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                className="input-web"
                placeholder="Svedna Clinic"
              />
            </FormField>
            <FormField label="Business sub text" hint="Tagline shown under clinic name">
              <Input
                value={form.subtitle}
                onChange={(e) => update('subtitle', e.target.value)}
                className="input-web"
                placeholder="Skin & Wellness Center"
              />
            </FormField>
          </section>

          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-card">
            <div className="flex border-b border-border/60">
              {(['details', 'timing'] as Tab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={cn(
                    'flex-1 py-3.5 text-sm font-semibold transition-colors',
                    tab === t
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary/50 text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t === 'details' ? 'Details' : 'Timing'}
                </button>
              ))}
            </div>

            <div className="p-6">
              {tab === 'details' ? (
                <FormField label="About business">
                  <textarea
                    value={form.about}
                    onChange={(e) => update('about', e.target.value)}
                    rows={5}
                    className="input-web w-full resize-none py-3"
                    placeholder="Describe your clinic services…"
                  />
                </FormField>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Set opening hours for patient token booking
                  </p>
                  {form.hours.map((day, index) => (
                    <div
                      key={day.day}
                      className={cn(
                        'rounded-xl border p-4 transition-colors',
                        day.enabled
                          ? 'border-border bg-secondary/30'
                          : 'border-dashed border-border/80 opacity-70',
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
                          Open
                        </label>
                      </div>
                      {day.enabled && (
                        <div className="grid grid-cols-2 gap-3">
                          <FormField label="Start time">
                            <Input
                              value={day.start}
                              onChange={(e) =>
                                updateDay(index, { start: e.target.value })
                              }
                              className="input-web"
                              placeholder="10:00 AM"
                            />
                          </FormField>
                          <FormField label="End time">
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
              )}
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Save business profile
          </Button>
        </form>
      </main>
    </div>
  )
}
