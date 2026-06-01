import { Plus, Phone, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { VendorPageHeader } from '@/components/layout/VendorPageHeader'
import { PageHero } from '@/components/layout/PageHero'
import { patients } from '@/mocks/data'
import { BookTokenDialog } from '@/components/BookTokenDialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Patients() {
  const [bookOpen, setBookOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search),
  )

  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero
          title="Patients"
          subtitle={`${patients.length} registered patients`}
          action={
            <Button
              className="gap-2 shadow-soft md:hidden"
              onClick={() => setBookOpen(true)}
            >
              <Plus className="h-4 w-4" />
              Add
            </Button>
          }
        />

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search by name or phone…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-web w-full pl-10"
            />
          </div>
          <Button
            className="hidden gap-2 sm:flex"
            onClick={() => setBookOpen(true)}
          >
            <Plus className="h-4 w-4" />
            Add patient / Book token
          </Button>
        </div>

        <div className="hidden web-card mb-4 overflow-hidden lg:block animate-fade-up">
          <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 border-b border-border/60 bg-secondary/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span />
            <span>Name</span>
            <span>Phone</span>
            <span className="text-right">Actions</span>
          </div>
          {filtered.map((patient, i) => (
            <Link
              key={patient.id}
              to={`/patients/${patient.id}`}
              className={cn(
                'grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 border-b border-border/40 px-6 py-4 transition-colors last:border-0 hover:bg-accent/40',
                'animate-fade-up',
              )}
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                {patient.initials}
              </div>
              <p className="font-semibold">{patient.name}</p>
              <p className="text-muted-foreground">{patient.phone}</p>
              <button
                type="button"
                onClick={(e) => e.preventDefault()}
                className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Phone className="h-4 w-4" />
              </button>
            </Link>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
          {filtered.map((patient, i) => (
            <Link
              key={patient.id}
              to={`/patients/${patient.id}`}
              className={cn(
                'web-card-interactive flex items-center gap-3 p-4 animate-fade-up',
              )}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                {patient.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold">{patient.name}</p>
                <p className="text-sm text-muted-foreground">{patient.phone}</p>
              </div>
              <button
                type="button"
                onClick={(e) => e.preventDefault()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary"
              >
                <Phone className="h-4 w-4" />
              </button>
            </Link>
          ))}
        </div>
      </div>

      <BookTokenDialog open={bookOpen} onOpenChange={setBookOpen} onBook={() => {}} />
    </div>
  )
}
