import { useId, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

interface TokenAnalyticsChartProps {
  points: number[]
  labels: string[]
  periodKey: string
  className?: string
}

const CHART = {
  width: 560,
  height: 200,
  padLeft: 44,
  padRight: 16,
  padTop: 12,
  padBottom: 32,
}

function niceMax(value: number): number {
  if (value <= 0) return 10
  const magnitude = 10 ** Math.floor(Math.log10(value))
  const normalized = value / magnitude
  const nice = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10
  return nice * magnitude
}

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return ''
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`

  let d = `M ${coords[0].x} ${coords[0].y}`
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i - 1] ?? coords[i]
    const p1 = coords[i]
    const p2 = coords[i + 1]
    const p3 = coords[i + 2] ?? p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`
  }
  return d
}

export function TokenAnalyticsChart({
  points,
  labels,
  periodKey,
  className,
}: TokenAnalyticsChartProps) {
  const uid = useId().replace(/:/g, '')
  const [hovered, setHovered] = useState<number | null>(null)

  const layout = useMemo(() => {
    const plotW = CHART.width - CHART.padLeft - CHART.padRight
    const plotH = CHART.height - CHART.padTop - CHART.padBottom
    const maxVal = niceMax(Math.max(...points, 0))
    const yTicks = 4
    const yStep = maxVal / yTicks

    const coords = points.map((v, i) => ({
      x:
        CHART.padLeft +
        (i / Math.max(points.length - 1, 1)) * plotW,
      y: CHART.padTop + plotH - (v / maxVal) * plotH,
      value: v,
    }))

    const linePath = buildSmoothPath(coords)
    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x} ${CHART.padTop + plotH} L ${coords[0].x} ${CHART.padTop + plotH} Z`
        : ''

    const yGrid = Array.from({ length: yTicks + 1 }, (_, i) => {
      const val = Math.round(maxVal - i * yStep)
      const y = CHART.padTop + (i / yTicks) * plotH
      return { val, y }
    })

    return { coords, linePath, areaPath, yGrid, plotH, maxVal }
  }, [points])

  const active = hovered !== null ? layout.coords[hovered] : null

  return (
    <div className={cn('relative w-full', className)}>
      <svg
        viewBox={`0 0 ${CHART.width} ${CHART.height}`}
        className="h-[220px] w-full select-none sm:h-[240px]"
        role="img"
        aria-label={`Token trend chart for ${periodKey}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(174 32% 42%)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="hsl(174 32% 42%)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {layout.yGrid.map(({ val, y }) => (
          <g key={val}>
            <line
              x1={CHART.padLeft}
              y1={y}
              x2={CHART.width - CHART.padRight}
              y2={y}
              stroke="hsl(var(--border))"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x={CHART.padLeft - 8}
              y={y + 4}
              textAnchor="end"
              className="fill-muted-foreground text-[11px]"
            >
              {val}
            </text>
          </g>
        ))}

        <line
          x1={CHART.padLeft}
          y1={CHART.padTop + layout.plotH}
          x2={CHART.width - CHART.padRight}
          y2={CHART.padTop + layout.plotH}
          stroke="hsl(var(--border))"
          strokeWidth="1"
        />

        {layout.areaPath && (
          <path
            d={layout.areaPath}
            fill={`url(#fill-${uid})`}
            className="transition-all duration-500"
          />
        )}

        {layout.linePath && (
          <path
            d={layout.linePath}
            fill="none"
            stroke="hsl(174 32% 42%)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {layout.coords.map((pt, i) => {
          const isActive = hovered === i
          return (
            <g
              key={`${periodKey}-${i}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              {isActive && (
                <line
                  x1={pt.x}
                  y1={CHART.padTop}
                  x2={pt.x}
                  y2={CHART.padTop + layout.plotH}
                  stroke="hsl(174 32% 42%)"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isActive ? 6 : 4}
                fill="white"
                stroke="hsl(174 32% 42%)"
                strokeWidth="2.5"
                className="transition-all duration-200"
              />
              <circle cx={pt.x} cy={pt.y} r="16" fill="transparent" />
            </g>
          )
        })}

        {labels.map((label, i) => {
          const x = layout.coords[i]?.x ?? CHART.padLeft
          const show =
            labels.length <= 7 ||
            i === 0 ||
            i === labels.length - 1 ||
            i % Math.ceil(labels.length / 6) === 0
          if (!show) return null
          return (
            <text
              key={`${label}-${i}`}
              x={x}
              y={CHART.height - 8}
              textAnchor="middle"
              className="fill-muted-foreground text-[10px] sm:text-[11px]"
            >
              {label}
            </text>
          )
        })}
      </svg>

      {active && hovered !== null && (
        <div
          className="pointer-events-none absolute z-10 rounded-xl border border-border/80 bg-card px-3 py-2 text-center shadow-card-hover animate-fade-in"
          style={{
            left: `${(active.x / CHART.width) * 100}%`,
            top: `${(active.y / CHART.height) * 100 - 12}%`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <p className="text-xs text-muted-foreground">
            {labels[hovered] ?? ''}
          </p>
          <p className="text-sm font-bold text-primary">{active.value} tokens</p>
        </div>
      )}
    </div>
  )
}
