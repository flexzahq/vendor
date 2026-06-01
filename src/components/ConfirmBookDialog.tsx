import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Hash } from 'lucide-react'

interface ConfirmBookDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  patientName: string
  onConfirm: () => void
}

export function ConfirmBookDialog({
  open,
  onOpenChange,
  patientName,
  onConfirm,
}: ConfirmBookDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-[32px] border-0 text-center [&>button]:hidden">
        <div className="mx-auto flex flex-col items-center gap-4 py-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-muted opacity-60" />
            <div className="relative flex h-16 w-16 items-center justify-center">
              <Hash className="h-12 w-12 text-muted-foreground" strokeWidth={2.5} />
            </div>
          </div>
          <h2 className="text-lg font-bold leading-snug">
            Want to book token for {patientName}?
          </h2>
          <p className="text-sm text-muted-foreground">
            Press yes for book no for cancel
          </p>
          <div className="flex w-full gap-3 pt-2">
            <Button
              type="button"
              variant="default"
              className="flex-1 rounded-xl"
              onClick={() => onOpenChange(false)}
            >
              No
            </Button>
            <Button
              type="button"
              className="flex-1 rounded-xl"
              onClick={() => {
                onConfirm()
                onOpenChange(false)
              }}
            >
              Yes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
