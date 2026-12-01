import type { Project } from '@/data/types'
import { ui } from '@/data/site'
import { useCountUp } from '@/hooks/useCountUp'
import { getHighlights, type Highlight } from '@/lib/portfolio'
import { cn } from '@/lib/utils'

const columnClass: Record<number, string> = { 2: 'min-[420px]:grid-cols-2', 3: 'min-[420px]:grid-cols-3' }

const formatNumber =(value: number) => value.toLocaleString('en-US')

/**
 * One total that counts up from 1. Screen readers get the final number only (the moving digits are
 * aria-hidden), so nothing is announced mid-count.
 */
function CountUpNumber({ value, suffix }: Pick<Highlight, 'value' | 'suffix'>) {
  const { ref, value: shown } = useCountUp<HTMLSpanElement>(value)
  return (
    <span ref={ref}>
      <span aria-hidden="true" className="select-none">
        {formatNumber(shown)}
        {suffix}
      </span>
      <span className="sr-only">
        {formatNumber(value)}
        {suffix}
      </span>
    </span>
  )
}

/** Up to three totals computed from the project data, each counting up when it comes into view. */
export function HighlightStats({ projects, className }: { projects: Project[]; className?: string }) {
  const highlights = getHighlights(projects)
  if (highlights.length === 0) return null

  return (
    <div className={cn('max-w-3xl', className)}>
      <dl
        aria-label={ui.highlights.label}
        className={cn(
          'grid grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border',
          // One column per total, so the bg-border gap trick never shows an empty grey cell.
          columnClass[highlights.length],
        )}
      >
        {highlights.map((highlight) => (
          <div key={highlight.key} className="flex flex-col-reverse justify-end gap-1 bg-background p-4 md:p-5">
            <dt className="text-sm leading-snug text-muted-foreground">{ui.highlights.labels[highlight.key]}</dt>
            <dd className="text-3xl font-semibold tracking-tight text-primary tabular-nums md:text-4xl">
              <CountUpNumber value={highlight.value} suffix={highlight.suffix} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-muted-foreground">{ui.highlights.note}</p>
    </div>
  )
}
