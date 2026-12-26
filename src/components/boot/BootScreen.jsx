import { useEffect } from 'react'
import { motion } from 'motion/react'
import { FaApple } from 'react-icons/fa'
import './boot.scss'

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
      <motion.div
        className="boot__logo"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <FaApple aria-hidden />
      </motion.div>
      <div className="boot__track">
        <motion.div
          className="boot__bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 0.35, 0.5, 1] }}
          transition={{ duration: 1.5, delay: 0.35, times: [0, 0.4, 0.65, 1], ease: 'easeInOut' }}
          onAnimationComplete={onDone}
        />
      </div>
    </motion.div>
  )
}
