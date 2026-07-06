import { useNavigate } from 'react-router-dom'
import { ArrowLeft, FileText, Globe, Share2, Star } from 'lucide-react'
import { FlexzaLogo } from '@/components/FlexzaLogo'
import { useSettingsEmbedded } from '@/hooks/use-settings-embedded'

export default function Help() {
  const navigate = useNavigate()
  const embedded = useSettingsEmbedded()

  return (
    <div className={embedded ? "pb-4" : "min-h-svh bg-[#F9F9F9] pb-8"}>
      {!embedded && (
      <header className="px-4 py-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </header>
      )}

      <main className={`flex flex-col items-center text-center ${embedded ? "px-2" : "px-6"}`}>
        <FlexzaLogo size="lg" className="mb-8" />

        <div className="mb-10 h-40 w-full max-w-xs">
          <svg viewBox="0 0 200 120" className="h-full w-full text-primary" aria-hidden>
            <rect x="25" y="35" width="55" height="40" rx="4" fill="currentColor" opacity="0.15" />
            <rect x="120" y="35" width="55" height="40" rx="4" fill="currentColor" opacity="0.15" />
            <path d="M55 58 L100 72 L145 58" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
        </div>

        <div className="w-full max-w-sm space-y-6">
          {[
            { label: 'Call Us', value: '+91 96626 43155' },
            { label: 'Mail us', value: 'flexzahq@gmail.com' },
            { label: 'Reach us', value: '9662643155' },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-lg font-bold">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-4">
          {[Share2, Globe, Share2].map((Icon, i) => (
            <button
              key={i}
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background"
              aria-label="Social link"
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
        </div>

        <div className="mt-auto flex w-full max-w-md gap-3 pt-12">
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-card py-4 shadow-card"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
              <Star className="h-4 w-4" />
            </span>
            Rate us
          </button>
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-card py-4 shadow-card"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
              <FileText className="h-4 w-4" />
            </span>
            Privacy Policy
          </button>
        </div>
      </main>
    </div>
  )
}
