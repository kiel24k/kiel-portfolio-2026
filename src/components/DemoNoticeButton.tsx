import { TriangleAlert, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { ui } from '@/data/site'

const { title, body } = ui.demoNotice

/**
 * Home page live-demo notice as a warning icon at the end of the Projects heading. Clicking it opens
 * the explanation in a popover, named by its title and with a close button so keyboard focus has
 * somewhere to go. The popover never prints; a print-only copy keeps the note on paper instead.
 */
export function DemoNoticeButton() {
  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={title}
            title={title}
            className="text-amber-600 hover:bg-amber-500/10 hover:text-amber-700 aria-expanded:bg-amber-500/10 aria-expanded:text-amber-700 dark:text-amber-400 dark:hover:bg-amber-400/10 dark:hover:text-amber-300 dark:aria-expanded:text-amber-300 print:hidden [&_svg:not([class*='size-'])]:size-5"
          >
            <TriangleAlert aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="relative border-amber-500/30 pr-10 print:hidden">
          <PopoverTitle className="flex items-center gap-2 font-semibold">
            <TriangleAlert aria-hidden="true" className="size-4 shrink-0 text-amber-600 dark:text-amber-400" />
            {title}
          </PopoverTitle>
          <PopoverDescription className="mt-2 leading-relaxed text-pretty text-popover-foreground/80">
            {body}
          </PopoverDescription>
          <PopoverClose asChild>
            <Button variant="ghost" size="icon-sm" aria-label={ui.demoNotice.closeLabel} className="absolute top-2 right-2">
              <X aria-hidden="true" />
            </Button>
          </PopoverClose>
        </PopoverContent>
      </Popover>
      <p className="hidden text-sm print:block">
        <strong>{title}:</strong> {body}
      </p>
    </>
  )
}
