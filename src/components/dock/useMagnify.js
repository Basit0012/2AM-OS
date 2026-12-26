import { useRef } from 'react'
import { useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

const REACH = 150 // how far from the pointer, in px, icons still grow
export const GROWTH = 1.5

/**
 * Makes the icons near the mouse grow and the others step aside.
 * Icons are only moved and scaled, never resized: a new size would lay the whole dock out again on every move.
 */
export function useMagnify({ count, size }) {
  const reducedMotion = useReducedMotion()
  const dockRef = useRef(null)
  const centres = useRef([])
  const pointer = useMotionValue(0)
  const amount = useSpring(0, { stiffness: 380, damping: 34, mass: 0.5 })

  const spread = useTransform(() => {
    const x = pointer.get()
    const strength = amount.get()
    const grown = Array.from({ length: count }, (_, index) => {
      const distance = Math.abs(x - (centres.current[index] ?? Infinity))
      // A cosine falloff has no corners, so growth starts and ends gently.
      return distance < REACH ? strength * size * (GROWTH - 1) * Math.cos((distance / REACH) * (Math.PI / 2)) : 0
    })
    // The spot under the mouse stays put, so the icon being pointed at never slides away.
    const left = grown.reduce((sum, extra, index) => {
      const start = centres.current[index] - size / 2
      return extra ? sum + extra * Math.min(1, Math.max(0, (x - start) / size)) : sum
    }, 0)
    let before = -left
    const icons = grown.map((extra) => {
      const x = before + extra / 2
      before += extra
      return { x, extra }
    })
    return { icons, left, right: before }
  })

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse' || reducedMotion) return
    const dock = dockRef.current
    if (amount.get() < 0.01) {
      centres.current = [...dock.querySelectorAll('.dock__slot')].map((slot) => slot.offsetLeft + size / 2)
    }
    pointer.set(event.clientX - dock.offsetLeft)
    amount.set(1)
  }

  return { dockRef, spread, onPointerMove, onPointerLeave: () => amount.set(0) }
}
