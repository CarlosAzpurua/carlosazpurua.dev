import { flushSync } from 'react-dom'

export interface Point { x: number; y: number }

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Applies a page-wide change and uncovers it as a circle growing from a point. */
export function reveal(update: () => void, from: Point | null) {
  if (!from || reducedMotion() || !('startViewTransition' in document)) {
    update()
    return
  }
  const transition = document.startViewTransition(() => flushSync(update))
  transition.ready
    .then(() => {
      const radius = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))
      const at = `at ${from.x}px ${from.y}px`
      document.documentElement.animate(
        { clipPath: [`circle(0px ${at})`, `circle(${radius}px ${at})`] },
        { duration: 750, easing: 'cubic-bezier(0.3, 0, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {
      /* the browser skipped the effect; the change itself is already applied */
    })
}
