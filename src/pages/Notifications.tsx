import { Hash } from 'lucide-react'
import { VendorPageHeader } from '@/components/layout/VendorPageHeader'
import { PageHero } from '@/components/layout/PageHero'
import { notifications } from '@/mocks/data'
import { cn } from '@/lib/utils'

export default function Notifications() {
  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero
          title="Notifications"
          subtitle={`${notifications.length} recent updates`}
        />

        <div className="mx-auto max-w-3xl space-y-3">
          {notifications.map((item, i) => (
            <article
              key={item.id}
              className={cn(
                'web-card-interactive flex gap-4 p-5 animate-fade-up',
              )}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                <Hash className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="leading-snug">
                  Token <strong>#{item.tokenNumber}</strong> booked by{' '}
                  <strong>{item.patientName}</strong>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.timestamp}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
