import { useEffect, useEffectEvent, useRef } from 'react'
import { motion } from 'motion/react'
import './boot.scss'

const FULL = 1500 // ms for the bar to fill from empty
const QUICK = 450 // ms to finish it on a reload

/**
 * index.html draws this same screen before any code has loaded, so change both together.
 * `from` is how far that one's bar had filled, and this one carries on from there.
 */
export default function BootScreen({ from, quick, onDone }) {
  const barRef = useRef(null)
  const done = useEffectEvent(onDone)

  useEffect(() => {
    const skip = () => done()
    // The browser runs this one by itself, so it stays smooth while the desktop is being built behind it.
    const fill = barRef.current.animate(
      { transform: [`scaleX(${from})`, `scaleX(${from + (1 - from) * 0.55})`, 'scaleX(1)'] },
      { duration: quick ? QUICK : Math.max(QUICK, FULL * (1 - from)), easing: 'ease-in-out', fill: 'both' },
    )
    fill.onfinish = skip
    window.addEventListener('keydown', skip)
    return () => {
      fill.cancel()
      window.removeEventListener('keydown', skip)
    }
  }, [from, quick])

  return (
    <motion.div
      className="boot"
      role="status"
      aria-label="Starting up"
      onClick={onDone}
      exit={{ opacity: 0 }}
      transition={{ duration: quick ? 0.3 : 0.6, ease: 'easeInOut' }}
    >
      <svg className="boot__logo" viewBox="0 0 384 512" aria-hidden>
        <use href="#apple-logo" />
      </svg>
      <div className="boot__track">
        <div ref={barRef} className="boot__bar" style={{ transform: `scaleX(${from})` }} />
      </div>
    </motion.div>
  )
}
