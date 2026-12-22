import type { PointerEvent } from 'react'

/**
 * Micro-interaction for the absence-type icons: the icon tilts to one side, then the other, and
 * comes back (−10° → +10° → 0°, 450ms). Mouse: once on each hover; leaving mid-swing eases the
 * icon back to rest instead of snapping. Touch / pen: once per tap. Off with prefers-reduced-motion.
 */
const SWAY: Keyframe[] = [
  { transform: 'rotate(0deg)' },
  { transform: 'rotate(-10deg)', offset: 0.3 },
  { transform: 'rotate(10deg)', offset: 0.7 },
  { transform: 'rotate(0deg)' },
]
const DURATION = 450
const SETTLE = 180

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const iconOf = (e: PointerEvent<HTMLElement>) => e.currentTarget.querySelector<HTMLElement>('.absence-type-icon')

function sway(icon: HTMLElement) {
  if (reducedMotion() || typeof icon.animate !== 'function') return
  icon.getAnimations().forEach((a) => a.cancel())
  icon.animate(SWAY, { duration: DURATION, easing: 'ease-in-out' })
}

/** Back to rest smoothly from wherever the swing is (no snap). */
function settle(icon: HTMLElement) {
  const running = icon.getAnimations().find((a) => a.playState === 'running')
  if (!running) return
  const from = getComputedStyle(icon).transform
  running.cancel()
  if (from && from !== 'none') icon.animate([{ transform: from }, { transform: 'rotate(0deg)' }], { duration: SETTLE, easing: 'ease-out' })
}

/** Handlers for an absence-type tile (the <label> holding the icon). */
export const swayHandlers = (disabled: boolean) => ({
  onPointerEnter: (e: PointerEvent<HTMLElement>) => {
    const icon = iconOf(e)
    if (!disabled && icon && e.pointerType === 'mouse') sway(icon)
  },
  onPointerLeave: (e: PointerEvent<HTMLElement>) => {
    const icon = iconOf(e)
    if (icon && e.pointerType === 'mouse') settle(icon)
  },
  onPointerDown: (e: PointerEvent<HTMLElement>) => {
    const icon = iconOf(e)
    if (!disabled && icon && e.pointerType !== 'mouse') sway(icon)
  },
})
