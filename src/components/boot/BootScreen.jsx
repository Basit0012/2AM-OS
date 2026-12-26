import { useEffect } from 'react'
import { motion } from 'motion/react'
import './boot.scss'

// index.html draws this same screen before any code has loaded, so change both together.
export default function BootScreen({ onDone }) {
  useEffect(() => {
    window.addEventListener('keydown', onDone)
    return () => window.removeEventListener('keydown', onDone)
  }, [onDone])

  return (
    <motion.div
      className="boot"
      role="status"
      aria-label="Starting up"
      onClick={onDone}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <svg className="boot__logo" viewBox="0 0 384 512" aria-hidden>
        <use href="#apple-logo" />
      </svg>
      <div className="boot__track">
        <motion.div
          className="boot__bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 0.35, 0.5, 1] }}
          transition={{ duration: 1.5, delay: 0.1, times: [0, 0.4, 0.65, 1], ease: 'easeInOut' }}
          onAnimationComplete={onDone}
        />
      </div>
    </motion.div>
  )
}
