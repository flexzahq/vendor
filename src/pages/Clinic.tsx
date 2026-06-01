import { useMemo, useState } from 'react'
import { Database, Phone, Users, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { VendorPageHeader } from '@/components/layout/VendorPageHeader'
import { PageHero } from '@/components/layout/PageHero'
import { QuickActions } from '@/components/QuickActions'
import { StatCard } from '@/components/ui/StatCard'
import { PeriodFilter } from '@/components/ui/PeriodFilter'
import { patients } from '@/mocks/data'
import { useVendorProfile } from '@/contexts/VendorProfileContext'
import { getStatsForPeriod } from '@/lib/dashboard-stats'
import { TokenAnalyticsChart } from '@/components/charts/TokenAnalyticsChart'
import type { DashboardPeriod } from '@/types'

export default function Clinic() {
  const { profile } = useVendorProfile()
  const [period, setPeriod] = useState<DashboardPeriod>('month')
  const stats = useMemo(() => getStatsForPeriod(period), [period])
  const recent = patients[0]
  const firstName = profile.name.replace(/^Dr\.\s*/i, '').split(' ')[0]

  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero
          title={`Good day, ${firstName}`}
          subtitle="Here's what's happening at your clinic today"
        />

        <div className="mb-8 hidden md:block animate-fade-up">
          <p className="text-sm font-medium text-primary">Welcome back</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">
            {profile.name}&apos;s Dashboard
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Max {profile.maxDailyTokens} tokens/day · ~{profile.avgCheckupMinutes}{' '}
            min per patient
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={TrendingUp}
            label={`Total tokens (${stats.label.toLowerCase()})`}
            value={String(stats.totalTokens)}
            trend={stats.trend}
            delay="stagger-1"
          />
          <StatCard
            icon={Users}
            label="In queue now"
            value={String(stats.queueCount)}
            delay="stagger-2"
          />
          <StatCard
            icon={Database}
            label="Est. wait time"
            value={stats.estimatedTime}
            delay="stagger-3"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="web-card animate-fade-up p-6 lg:col-span-2 stagger-2">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Token analytics · {stats.label}
                </p>
                <p className="text-3xl font-bold tracking-tight transition-all">
                  {stats.totalTokens}
                </p>
              </div>
              <PeriodFilter value={period} onChange={setPeriod} />
            </div>
            <TokenAnalyticsChart
              key={period}
              periodKey={period}
              points={stats.chartPoints}
              labels={stats.chartLabels}
              className="mt-4"
            />
            <div className="mt-6 grid gap-4 border-t border-border/60 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-xl bg-accent/50 p-4">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">New Patients</p>
                  <p className="text-lg font-bold">
                    {stats.newPatients}
                    <span className="text-sm font-normal text-muted-foreground">
                      {' '}
                      ({stats.newPatientsPercent}%)
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl bg-secondary/80 p-4">
                <Database className="h-8 w-8 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Returning</p>
                  <p className="text-lg font-bold">
                    {stats.oldPatients}
                    <span className="text-sm font-normal text-muted-foreground">
                      {' '}
                      ({stats.oldPatientsPercent}%)
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="web-card animate-fade-up p-6 stagger-3">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold">Recent arrival</h3>
              <Link to="/patients">
                <span className="text-sm font-semibold text-primary hover:underline">
                  See all
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-border/50 bg-secondary/30 p-4 transition-colors hover:border-primary/20">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-lg font-bold text-primary">
                {recent.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold">{recent.name}</p>
                <p className="text-sm text-muted-foreground">{recent.phone}</p>
              </div>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition-transform hover:scale-105"
                aria-label={`Call ${recent.name}`}
              >
                <Phone className="h-4 w-4" />
              </button>
            </div>
          </section>
        </div>

        <section className="mt-8">
          <h3 className="mb-4 text-lg font-bold">Quick actions</h3>
          <QuickActions />
        </section>
      </div>
    </div>
  )
}
