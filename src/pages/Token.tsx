import { useMemo, useState } from 'react'
import {
  Clock,
  Hash,
  Pencil,
  Plus,
  Search,
  Users,
  Inbox,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { VendorPageHeader } from '@/components/layout/VendorPageHeader'
import { PageHero } from '@/components/layout/PageHero'
import {
  currentToken as initialServing,
  queueTokens as initialWaiting,
  skippedTokens as initialSkipped,
  completedTokens as initialCompleted,
  patients,
} from '@/mocks/data'
import { Button } from '@/components/ui/button'
import { StatCard } from '@/components/ui/StatCard'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { QueueTabBar, type QueueTabKey } from '@/components/ui/QueueTabBar'
import { ReorderableQueueList } from '@/components/queue/ReorderableQueueList'
import { BookTokenDialog } from '@/components/BookTokenDialog'
import { ConfirmBookDialog } from '@/components/ConfirmBookDialog'
import { useVendorProfile } from '@/contexts/VendorProfileContext'
import type { QueueToken } from '@/types'

function formatEstWait(minutesPerPatient: number, queueSize: number): string {
  const total = minutesPerPatient * queueSize
  if (total < 60) return `${total}m`
  const h = Math.floor(total / 60)
  const m = total % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

function cloneToken(t: QueueToken): QueueToken {
  return { ...t }
}

function EmptyQueue({ tab }: { tab: QueueTabKey }) {
  const messages: Record<QueueTabKey, { title: string; desc: string }> = {
    current: {
      title: 'No patients in queue',
      desc: 'Book a token or wait for new bookings.',
    },
    skipped: {
      title: 'No skipped tokens',
      desc: 'Skipped patients will appear here.',
    },
    completed: {
      title: 'No completed tokens today',
      desc: 'Completed visits will show in this list.',
    },
  }
  const { title, desc } = messages[tab]
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
        <Inbox className="h-7 w-7 text-muted-foreground" />
      </div>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{desc}</p>
    </div>
  )
}

export default function Token() {
  const { profile } = useVendorProfile()
  const [activeTab, setActiveTab] = useState<QueueTabKey>('current')
  const [canBook, setCanBook] = useState(true)
  const [bookOpen, setBookOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pendingName, setPendingName] = useState('')
  const [search, setSearch] = useState('')

  const [serving, setServing] = useState<QueueToken | null>(() =>
    cloneToken({ ...initialServing, status: 'serving' }),
  )
  const [waiting, setWaiting] = useState<QueueToken[]>(() =>
    initialWaiting.map((t) => cloneToken({ ...t, status: 'waiting' })),
  )
  const [skipped, setSkipped] = useState<QueueToken[]>(() =>
    initialSkipped.map((t) => cloneToken({ ...t })),
  )
  const [completed, setCompleted] = useState<QueueToken[]>(() =>
    initialCompleted.map((t) => cloneToken({ ...t })),
  )

  const lists: Record<QueueTabKey, QueueToken[]> = {
    current: waiting,
    skipped,
    completed,
  }

  const counts: Record<QueueTabKey, number> = {
    current: waiting.length,
    skipped: skipped.length,
    completed: completed.length,
  }

  const displayList = useMemo(() => {
    const base = lists[activeTab]
    if (!search.trim()) return base
    const q = search.toLowerCase()
    return base.filter(
      (t) =>
        t.patientName.toLowerCase().includes(q) ||
        String(t.number).includes(q),
    )
  }, [activeTab, search, waiting, skipped, completed])

  const canReorder = !search.trim()

  const handleReorder = (next: QueueToken[]) => {
    if (activeTab === 'current') setWaiting(next)
    else if (activeTab === 'skipped') setSkipped(next)
    else setCompleted(next)
    toast.success('Queue order updated')
  }

  const estTime = formatEstWait(
    profile.avgCheckupMinutes,
    waiting.length + (serving ? 1 : 0),
  )

  const bookedToday = completed.length + (serving ? 1 : 0)

  const advanceToNext = (
    action: 'completed' | 'skipped',
    message: string,
  ) => {
    if (!serving) return

    const done = cloneToken({
      ...serving,
      status: action === 'completed' ? 'completed' : 'skipped',
    })

    if (action === 'completed') {
      setCompleted((prev) => [done, ...prev])
    } else {
      setSkipped((prev) => [done, ...prev])
    }

    if (waiting.length > 0) {
      const [next, ...rest] = waiting
      setServing(cloneToken({ ...next, status: 'serving' }))
      setWaiting(rest)
      toast.success(message, {
        description: `Now serving #${next.number} — ${next.patientName}`,
      })
    } else {
      setServing(null)
      toast.success(message, { description: 'Queue is empty' })
    }
  }

  const handleMarkComplete = () => {
    if (!serving) {
      toast.error('No token is being served')
      return
    }
    advanceToNext(
      'completed',
      `Token #${serving.number} marked complete`,
    )
  }

  const handleSkip = () => {
    if (!serving) {
      toast.error('No token is being served')
      return
    }
    advanceToNext('skipped', `Token #${serving.number} skipped`)
  }

  const servingPatientId =
    patients.find((p) => p.name === serving?.patientName)?.id ?? '1'

  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero
          title="Queue"
          subtitle={`~${profile.avgCheckupMinutes} min/patient · max ${profile.maxDailyTokens} tokens/day`}
          action={
            <Button
              className="gap-2 shadow-soft md:hidden"
              onClick={() => setBookOpen(true)}
            >
              <Plus className="h-4 w-4" />
              Book
            </Button>
          }
        />

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={Users}
            label="In queue"
            value={String(waiting.length)}
            delay="stagger-1"
          />
          <StatCard
            icon={Clock}
            label="Est. time"
            value={estTime}
            delay="stagger-2"
          />
          <StatCard
            icon={Hash}
            label="Booked today"
            value={`${bookedToday}/${profile.maxDailyTokens}`}
            delay="stagger-3"
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-5">
          <div className="space-y-4 xl:col-span-2">
            <div className="web-card ticket-scallop animate-fade-up p-6 shadow-glow stagger-1">
              {serving ? (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Now serving
                      </p>
                      <p className="mt-1 text-5xl font-bold tracking-tight text-primary">
                        #{serving.number}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{serving.patientName}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {serving.dateLabel}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-2 sm:grid-cols-3">
                    <Button
                      variant="black"
                      className="rounded-xl"
                      onClick={handleSkip}
                    >
                      Skip
                    </Button>
                    <Button variant="black" className="rounded-xl" asChild>
                      <Link to={`/patients/${servingPatientId}`}>Profile</Link>
                    </Button>
                    <Button className="rounded-xl" onClick={handleMarkComplete}>
                      Mark Complete
                    </Button>
                  </div>
                </>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-lg font-semibold text-muted-foreground">
                    No active token
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Queue is clear for now
                  </p>
                </div>
              )}
            </div>

            <div className="web-card animate-fade-up p-5 stagger-2">
              <p className="mb-3 font-semibold">Can book new token?</p>
              <SegmentedControl
                options={[
                  { value: 'yes' as const, label: 'Yes' },
                  { value: 'no' as const, label: 'No' },
                ]}
                value={canBook ? 'yes' : 'no'}
                onChange={(v) => setCanBook(v === 'yes')}
              />
            </div>
          </div>

          <div className="space-y-4 xl:col-span-3">
            <QueueTabBar
              active={activeTab}
              onChange={setActiveTab}
              counts={counts}
            />

            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder={`Search ${activeTab} queue…`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input-web w-full pl-10"
                />
              </div>
              <Button
                size="icon"
                className="h-11 w-11 shrink-0 rounded-xl"
                onClick={() => setBookOpen(true)}
              >
                <Plus className="h-5 w-5" />
              </Button>
            </div>

            <div className="web-card overflow-hidden animate-fade-up">
              {displayList.length === 0 ? (
                <EmptyQueue tab={activeTab} />
              ) : (
                <>
                  <div className="flex items-center justify-between border-b border-border/60 bg-secondary/40 px-4 py-3 lg:grid lg:grid-cols-[1fr_auto_auto_auto] lg:gap-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Patient
                    </span>
                    <span className="hidden text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:block">
                      Time
                    </span>
                    <span className="hidden text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:block">
                      Token
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:text-right">
                      Actions
                    </span>
                  </div>
                  <ReorderableQueueList
                    items={displayList}
                    activeTab={activeTab}
                    canReorder={canReorder}
                    onReorder={handleReorder}
                    highlightId={serving?.id ?? null}
                    renderActions={() => (
                      <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105"
                        aria-label="Edit patient"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    )}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <BookTokenDialog
        open={bookOpen}
        onOpenChange={setBookOpen}
        onBook={(name) => {
          setPendingName(name)
          setConfirmOpen(true)
        }}
      />
      <ConfirmBookDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        patientName={pendingName || 'Guest'}
        onConfirm={() => {}}
      />
    </div>
  )
}
