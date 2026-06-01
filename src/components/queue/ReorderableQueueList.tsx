import { useState } from 'react'
import { Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { QueueToken } from '@/types'
import type { QueueTabKey } from '@/components/ui/QueueTabBar'

function reorderByIndex<T>(list: T[], from: number, to: number): T[] {
  if (from === to) return list
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

interface ReorderableQueueListProps {
  items: QueueToken[]
  activeTab: QueueTabKey
  canReorder: boolean
  onReorder: (next: QueueToken[]) => void
  highlightId?: string | null
  renderActions: (token: QueueToken) => React.ReactNode
}

export function ReorderableQueueList({
  items,
  activeTab,
  canReorder,
  onReorder,
  highlightId,
  renderActions,
}: ReorderableQueueListProps) {
  const [dragId, setDragId] = useState<string | null>(null)
  const [overId, setOverId] = useState<string | null>(null)

  const handleDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) {
      setDragId(null)
      setOverId(null)
      return
    }
    const from = items.findIndex((t) => t.id === dragId)
    const to = items.findIndex((t) => t.id === targetId)
    if (from === -1 || to === -1) return
    onReorder(reorderByIndex(items, from, to))
    setDragId(null)
    setOverId(null)
  }

  return (
    <div className="divide-y divide-border/50">
      {canReorder && items.length > 1 && (
        <p className="bg-accent/30 px-4 py-2 text-center text-xs text-muted-foreground">
          Drag the menu icon to reorder queue position
        </p>
      )}
      {items.map((token) => {
        const isDragging = dragId === token.id
        const isOver = overId === token.id && dragId !== token.id

        return (
          <div
            key={token.id}
            onDragOver={(e) => {
              if (!canReorder || !dragId) return
              e.preventDefault()
              setOverId(token.id)
            }}
            onDragLeave={() => {
              if (overId === token.id) setOverId(null)
            }}
            onDrop={(e) => {
              e.preventDefault()
              if (canReorder) handleDrop(token.id)
            }}
            className={cn(
              'flex flex-wrap items-center gap-3 p-4 transition-all lg:grid lg:grid-cols-[1fr_auto_auto_auto] lg:gap-4',
              isDragging && 'opacity-40',
              isOver && 'bg-primary/10 ring-2 ring-inset ring-primary/30',
              !isDragging && 'hover:bg-accent/30',
              highlightId === token.id && 'bg-primary/5',
            )}
          >
            <div className="flex min-w-[180px] flex-1 items-center gap-3">
              <div
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-semibold',
                  activeTab === 'skipped' && 'bg-amber-100 text-amber-800',
                  activeTab === 'completed' && 'bg-emerald-100 text-emerald-800',
                  activeTab === 'current' && 'bg-primary/10 text-primary',
                )}
              >
                {token.patientInitials}
              </div>
              <div>
                <p className="font-semibold">{token.patientName}</p>
                <p className="text-xs text-muted-foreground lg:hidden">
                  {token.dateLabel}
                </p>
              </div>
            </div>
            <p className="hidden text-sm text-muted-foreground lg:block">
              {token.dateLabel}
            </p>
            <p
              className={cn(
                'font-bold',
                activeTab === 'current' && 'text-primary',
                activeTab === 'skipped' && 'text-amber-700',
                activeTab === 'completed' && 'text-emerald-700',
              )}
            >
              #{token.number}
            </p>
            <div className="flex gap-1 lg:justify-end">
              {renderActions(token)}
              <button
                type="button"
                draggable={canReorder}
                onDragStart={(e) => {
                  if (!canReorder) return
                  setDragId(token.id)
                  e.dataTransfer.effectAllowed = 'move'
                  e.dataTransfer.setData('text/plain', token.id)
                }}
                onDragEnd={() => {
                  setDragId(null)
                  setOverId(null)
                }}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition-transform',
                  canReorder
                    ? 'cursor-grab active:cursor-grabbing hover:scale-105'
                    : 'cursor-not-allowed opacity-40',
                )}
                aria-label={
                  canReorder ? 'Drag to reorder' : 'Reorder disabled while searching'
                }
                title={
                  canReorder ? 'Drag to move in queue' : 'Clear search to reorder'
                }
              >
                <Menu className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
