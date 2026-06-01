import { Link } from 'react-router-dom'
import { QuebaLogo } from '@/components/QuebaLogo'
import { Button } from '@/components/ui/button'

export default function Verification() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-mint px-6">
      <QuebaLogo size="lg" className="mb-8" />
      <div className="mb-8 max-w-xs text-center">
        <svg viewBox="0 0 200 120" className="mx-auto h-40 w-full text-primary" aria-hidden>
          <rect x="20" y="30" width="60" height="45" rx="4" fill="currentColor" opacity="0.2" />
          <rect x="120" y="30" width="60" height="45" rx="4" fill="currentColor" opacity="0.2" />
          <path d="M50 55 L100 70 L150 55" stroke="currentColor" strokeWidth="4" fill="none" />
          <ellipse cx="100" cy="75" rx="25" ry="8" fill="currentColor" opacity="0.3" />
        </svg>
      </div>
      <h1 className="text-center text-2xl font-bold md:text-3xl">
        You&apos;re almost ready!
      </h1>
      <p className="mt-4 max-w-md text-center text-muted-foreground">
        Your account has been created. Our team will verify and grant master access
        shortly. You&apos;ll be notified once everything&apos;s set to go.
      </p>
      <Link to="/help" className="mt-8 w-full max-w-xs">
        <Button size="lg" className="w-full">
          Contact us
        </Button>
      </Link>
    </div>
  )
}
