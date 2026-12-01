import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

/** Ease-out cubic: fast at first, settling gently on the final number. */
const easeOut = (t: number) => 1 - (1 - t) ** 3

/** Whether counting up should run at all: motion allowed, not printing, and the browser can observe. */
function canAnimate(target: number): boolean {
  return (
    target > 1 &&
    typeof window !== 'undefined' &&
    typeof IntersectionObserver !== 'undefined' &&
    !window.matchMedia(REDUCED_MOTION).matches &&
    !window.matchMedia('print').matches
  )
}

/**
 * Counts from 1 up to `target` the first time the element scrolls into view.
 *
 * With reduced motion, without IntersectionObserver or while printing, the final number shows straight
 * away; printing mid-count also jumps to the end. The start value (1) is chosen during the first
 * render, so the final number never flashes before the count begins.
 */
export function useCountUp<T extends HTMLElement>(target: number, durationMs = 1600) {
  const ref = useRef<T>(null)
  const [value, setValue] = useState(() => (canAnimate(target) ? 1 : target))

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || !canAnimate(target)) return

    let frame = 0
    let start: number | undefined

    const tick = (now: number) => {
      start ??= now
      const progress = Math.min((now - start) / durationMs, 1)
      setValue(Math.max(1, Math.round(1 + (target - 1) * easeOut(progress))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    const finish = () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      // Flushed now so the final number is in the DOM before the print snapshot (as in usePrinting).
      flushSync(() => setValue(target))
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      frame = requestAnimationFrame(tick)
    })

    observer.observe(node)
    window.addEventListener('beforeprint', finish)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('beforeprint', finish)
    }
  }, [target, durationMs])

  return { ref, value }
}
