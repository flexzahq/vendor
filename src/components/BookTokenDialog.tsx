import { Phone, User } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface BookTokenDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBook: (name: string, mobile: string) => void
}

export function BookTokenDialog({
  open,
  onOpenChange,
  onBook,
}: BookTokenDialogProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = String(form.get('name') || 'Guest')
    const mobile = String(form.get('mobile') || '')
    onBook(name, mobile)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl border-0 bg-secondary/50 sm:max-w-md [&>button]:hidden">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">Book Token</DialogTitle>
          <p className="text-center text-sm text-muted-foreground">
            Fill below details and do quick token book
          </p>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="flex overflow-hidden rounded-xl">
            <div className="flex w-14 shrink-0 items-center justify-center bg-foreground">
              <User className="h-5 w-5 text-background" />
            </div>
            <Input
              name="name"
              placeholder="Full name"
              className="rounded-none rounded-r-xl"
              defaultValue="Hardik Kareliya"
            />
          </div>
          <div className="flex overflow-hidden rounded-xl">
            <div className="flex w-14 shrink-0 items-center justify-center bg-foreground">
              <Phone className="h-5 w-5 text-background" />
            </div>
            <Input
              name="mobile"
              type="tel"
              placeholder="Mobile number"
              className="rounded-none rounded-r-xl"
              defaultValue="8866388440"
            />
          </div>
          <Button type="submit" size="lg" className="w-full rounded-2xl shadow-md">
            Book Now
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
