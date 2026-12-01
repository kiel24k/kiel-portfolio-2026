import type { ReactNode } from 'react'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

interface SectionProps {
  id: string
  title: string
  intro?: string
  /** Shown at the end of the heading row, aligned to the top (e.g. an icon button). */
  action?: ReactNode
  className?: string
  children: ReactNode
}

/** A top-level page section with an h2 and an anchor id for the header navigation. */
export function Section({ id, title, intro, action, className, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={cn('border-t py-14 outline-none md:py-20', className)}
    >
      <Container>
        <Reveal>
          <header className="mb-8 flex items-start justify-between gap-4 md:mb-10 print:block">
            <div className="max-w-2xl">
              <h2 id={headingId} className="text-2xl font-semibold tracking-tight md:text-3xl">
                {title}
              </h2>
              {intro ? <p className="mt-3 text-base leading-relaxed text-muted-foreground">{intro}</p> : null}
            </div>
            {action ? <div className="shrink-0 print:mt-3">{action}</div> : null}
          </header>
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
