import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react'
import { FaRecycle } from 'react-icons/fa'
import { useTrash } from '../../context/trashContext'

const paper = [
  { d: 'M27 22l6-13 12-3 8 9-3 10-14 3z', fill: '#fdfdfd' },
  { d: 'M47 24l4-15 13-2 10 8-2 11-15 3z', fill: '#e9ecf0' },
]

/** The bin. It leans in when a file is held over it, and swallows what is dropped. */
export default function TrashIcon() {
  const { trashed, hovering } = useTrash()
  const reducedMotion = useReducedMotion()
  const [scope, animate] = useAnimate()
  const previous = useRef(trashed.length)

  useEffect(() => {
    const change = trashed.length - previous.current
    previous.current = trashed.length
    if (!change || reducedMotion) return
    const gulp = { rotate: [0, -7, 6, -3, 0], scaleY: [1, 0.8, 1.1, 0.97, 1], scaleX: [1, 1.13, 0.94, 1.02, 1] }
    const spit = { rotate: [0, 8, -8, 4, 0], y: [0, -9, 0, -3, 0] }
    animate(scope.current, change > 0 ? gulp : spit, { duration: 0.55, ease: 'easeOut' })
  }, [trashed.length, reducedMotion, animate, scope])

  return (
    <motion.span
      className="trash-icon"
      animate={{ scale: hovering ? 1.22 : 1, y: hovering ? -5 : 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 16 }}
    >
      <span ref={scope} className="trash-icon__bin">
        <svg viewBox="0 0 100 100" aria-hidden>
          <linearGradient id="trash-body" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#fff" stopOpacity="0.93" />
            <stop offset="0.5" stopColor="#eef1f5" stopOpacity="0.8" />
            <stop offset="1" stopColor="#cfd5de" stopOpacity="0.93" />
          </linearGradient>
          <ellipse cx="50" cy="21" rx="35" ry="8" fill="#8f98a6" />
          <AnimatePresence>
            {trashed.length > 0 &&
              paper.map((ball, index) => (
                <motion.path
                  key={ball.d}
                  d={ball.d}
                  fill={ball.fill}
                  stroke="#c3c9d2"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                  initial={{ y: 26, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 26, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 + index * 0.06 }}
                />
              ))}
          </AnimatePresence>
          <path d="M15 21a35 8 0 0 0 70 0l-7 66a8 8 0 0 1-8 7H30a8 8 0 0 1-8-7z" fill="url(#trash-body)" />
          <path d="M15 21a35 8 0 0 0 70 0" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <FaRecycle x="34" y="44" size="32" color="#8b94a3" />
        </svg>
      </span>
    </motion.span>
  )
}
