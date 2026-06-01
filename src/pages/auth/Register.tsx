import { Link, useNavigate } from 'react-router-dom'
import { QuebaLogo } from '@/components/QuebaLogo'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function Register() {
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/verification')
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md animate-fade-up">
        <div className="mb-8 text-center lg:text-left">
          <QuebaLogo size="lg" className="justify-center lg:justify-start" />
        </div>
        <div className="web-card p-8">
          <h1 className="text-2xl font-bold tracking-tight">Create account</h1>
          <p className="mt-2 text-muted-foreground">
            Register your clinic on Queba
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input placeholder="First name" className="input-web" />
              <Input placeholder="Last name" className="input-web" />
            </div>
            <Input type="email" placeholder="Email address" className="input-web" />
            <Input type="tel" placeholder="Mobile number" className="input-web" />
            <Button type="submit" size="lg" className="mt-2 w-full">
              Create Account
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Have an account?</span>
            <Link to="/login">
              <Button variant="black" size="sm" className="rounded-full px-5">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
