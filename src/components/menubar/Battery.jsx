import { AnimatePresence, motion } from 'motion/react'
import { useBattery } from '../../hooks/useBattery'

const LOW = 20
const spring = { type: 'spring', stiffness: 140, damping: 20 }

/** The real battery of the visitor's laptop. Safari and Firefox don't share it, so nothing shows there. */
export default function Battery() {
  const battery = useBattery()
  if (!battery) return null

  const { percent, charging } = battery
  const colour = charging ? '#34d058' : percent <= LOW ? '#ff453a' : '#ffffff'

  return (
    <span className="battery" role="img" aria-label={`Battery ${percent}%${charging ? ', charging' : ''}`}>
      <span aria-hidden>{percent}%</span>
      <svg viewBox="0 0 29 14" aria-hidden>
        <rect x="0.6" y="0.6" width="24.8" height="12.8" rx="4" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M27 4.7v4.6c1-.4 1.6-1.3 1.6-2.3s-.6-1.9-1.6-2.3z" fill="#fff" fillOpacity="0.6" />
        {/* Keyed on `charging`, so plugging in or out refills it from empty. */}
        <motion.rect
          key={charging ? 'charging' : 'battery'}
          x="2.4"
          y="2.4"
          width="21.2"
          height="9.2"
          rx="2.3"
          style={{ originX: 0 }}
          initial={{ scaleX: 0, fill: colour }}
          animate={{ scaleX: Math.max(percent, 4) / 100, fill: colour }}
          transition={spring}
        />
        <AnimatePresence>
          {charging && (
            <motion.path
              key="bolt"
              d="M14.6 0.8L8.2 7.9h4l-1 5.3 6.6-7.2h-4.1z"
              fill="#fff"
              stroke="#1d2b45"
              strokeWidth="1.3"
              strokeLinejoin="round"
              paintOrder="stroke"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 14, delay: 0.15 }}
            />
          )}
        </AnimatePresence>
      </svg>
    </span>
  )
}
