import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Shield, Clock, Users } from 'lucide-react'
import { QuebaLogo } from '@/components/QuebaLogo'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const features = [
  { icon: Users, text: 'Manage patient queue in real time' },
  { icon: Clock, text: 'Estimated wait & token analytics' },
  { icon: Shield, text: 'Secure clinic staff portal' },
]

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/clinic')
  }

  return (
    <div className="flex min-h-svh">
      <div className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
        <QuebaLogo className="relative z-10 [&_span]:text-white" />
        <div className="relative z-10 max-w-md animate-fade-up">
          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            Run your clinic queue from the browser
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/85">
            Queba helps doctors and staff manage tokens, patients, and
            notifications — without the chaos of a physical waiting line.
          </p>
          <ul className="mt-10 space-y-4">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 text-sm text-primary-foreground/70">
          © Queba Clinic Portal
        </p>
      </div>

      <div className="flex flex-1 flex-col justify-center bg-background px-6 py-10 sm:px-12 lg:max-w-xl lg:px-16">
        <div className="mx-auto w-full max-w-md animate-fade-up">
          <div className="mb-8 lg:hidden">
            <QuebaLogo size="lg" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Login</h2>
          <p className="mt-2 text-muted-foreground">
            Sign in to your clinic dashboard
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Email or mobile
              </label>
              <Input
                type="text"
                placeholder="Email address or mobile number"
                defaultValue="nikulagrawat@gmail.com"
                className="input-web h-12"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  defaultValue="password"
                  className="input-web h-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
            <div className="text-right">
              <button
                type="button"
                className="text-sm font-medium text-primary transition-colors hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <Button type="submit" size="lg" className="w-full">
              Login now
            </Button>
          </form>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>No account?</span>
            <Link to="/register">
              <Button variant="black" size="sm" className="rounded-full px-5">
                Register
              </Button>
            </Link>
          </div>

          <p className="mt-10 text-center text-xs text-muted-foreground">
            <button type="button" className="hover:text-foreground">
              Privacy Policy
            </button>
            {' · '}
            <Link to="/help" className="hover:text-foreground">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
