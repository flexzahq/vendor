import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Phone,
} from 'lucide-react'
import { patients, patientHistory } from '@/mocks/data'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function PatientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const patient = patients.find((p) => p.id === id) ?? patients[0]

  return (
    <div className="min-h-svh bg-background">
      <div className="page-container max-w-3xl">
        <header className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-white shadow-sm transition-all hover:shadow-soft"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-white shadow-sm"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </header>

        <div className="web-card flex flex-col items-center p-8 animate-fade-up">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/15 text-3xl font-bold text-primary ring-4 ring-white shadow-soft">
            {patient.initials}
          </div>
          <h1 className="mt-5 text-2xl font-bold">{patient.name}</h1>
          <p className="text-muted-foreground">{patient.phone}</p>

          <div className="mt-8 flex gap-4">
            <Button size="icon" className="h-12 w-12 rounded-full shadow-soft">
              <Phone className="h-5 w-5" />
            </Button>
            <Button
              size="icon"
              variant="black"
              className="h-12 w-12 rounded-full"
            >
              <Pencil className="h-5 w-5" />
            </Button>
            <Button size="icon" className="h-12 w-12 rounded-full shadow-soft">
              <MessageSquare className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <h2 className="mb-4 mt-8 text-lg font-bold">Visit history</h2>
        <div className="space-y-3">
          {patientHistory.map((visit, i) => (
            <article
              key={visit.id}
              className={cn('web-card-interactive p-5 animate-fade-up')}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-start justify-between">
                <p className="font-bold">{visit.doctorName}</p>
                <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-sm font-bold text-primary">
                  #{visit.number}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {visit.dateLabel}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
