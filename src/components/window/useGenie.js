import { useLayoutEffect, useRef } from 'react'
import { animate, useMotionValue } from 'motion/react'
import { genieTransform } from '../../lib/genie'

const DURATION = 0.62

/**
 * Moves an element between its place on screen and its dock icon.
 * Reversing midway carries on from the current shape.
 */
export function useGenie({ minimized, getIcon, reducedMotion }) {
  const ref = useRef(null)
  const progress = useMotionValue(1) // 1 is inside the icon, 0 is the resting window

  useLayoutEffect(() => {
    const node = ref.current
    const win = node.parentElement.getBoundingClientRect()
    const icon = getIcon()?.getBoundingClientRect() ?? {
      left: window.innerWidth / 2 - 24,
      top: window.innerHeight - 60,
      width: 48,
      height: 48,
    }

    const paint = (p) => {
      node.style.transform = reducedMotion ? 'none' : genieTransform(win, icon, p)
      node.style.opacity = reducedMotion ? 1 - p : Math.min(1, (1 - p) / 0.12)
    }

    const target = minimized ? 1 : 0
    node.style.visibility = 'visible'
    node.style.willChange = 'transform, opacity'
    paint(progress.get())

    const controls = animate(progress, target, {
      duration: reducedMotion ? 0.15 : Math.max(0.2, DURATION * Math.abs(target - progress.get())),
      ease: 'linear', // the easing lives in the corner paths
      onUpdate: paint,
      onComplete: () => {
        paint(target)
        node.style.willChange = 'auto'
        if (minimized) node.style.visibility = 'hidden'
      },
    })
    return () => controls.stop()
  }, [minimized, getIcon, reducedMotion, progress])

  return ref
}
