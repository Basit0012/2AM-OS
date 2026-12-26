import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useReducedMotion, useTransform } from 'motion/react'
import { useWindows } from '../../context/windowsContext'
import { GROWTH } from './useMagnify'

const REST = 90 // ms the mouse stays on an icon before its app is fetched, so passing over the dock fetches nothing

const itemVariants = {
  hidden: { y: 70, opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 320, damping: 19 } },
}

export default function DockItem({ app, index, size, spread }) {
  const { windows, setDockIcon, open } = useWindows()
  const reducedMotion = useReducedMotion()
  const tileRef = useRef(null)
  const resting = useRef(null)
  const [labelled, setLabelled] = useState(false)

  const isRunning = windows.some((win) => win.id === app.id)
  const Icon = app.icon

  const x = useTransform(spread, ({ icons }) => icons[index].x)
  const dividerX = useTransform(spread, ({ icons }) => icons[index].x - icons[index].extra / 2)
  const scale = useTransform(spread, ({ icons }) => (1 + icons[index].extra / size) / GROWTH)
  const labelY = useTransform(spread, ({ icons }) => -icons[index].extra)

  useEffect(() => {
    setDockIcon(app.id, tileRef.current)
    return () => setDockIcon(app.id, null)
  }, [app.id, setDockIcon])

  const launch = () => {
    if (!isRunning && !reducedMotion) {
      animate(tileRef.current, { y: [0, -24, 0, -9, 0] }, { duration: 0.75, times: [0, 0.3, 0.6, 0.8, 1], ease: 'easeInOut' })
    }
    open(app.id)
  }

  return (
    <>
      {app.bare && <motion.span className="dock__divider" style={{ x: dividerX }} />}
      <motion.div className="dock__slot" variants={itemVariants} style={{ x }}>
        <motion.span className="dock__label-spot" aria-hidden style={{ y: labelY }}>
          <AnimatePresence>
            {labelled && (
              <motion.span
                className="dock__label"
                initial={{ opacity: 0, y: 6, x: '-50%', scale: 0.92 }}
                animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
                exit={{ opacity: 0, x: '-50%', transition: { duration: 0.1 } }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                {app.label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
        <motion.button
          style={{ scale }}
          type="button"
          className="dock__button"
          aria-label={isRunning ? `${app.label}, running` : app.label}
          onClick={launch}
          onPointerEnter={(event) => {
            resting.current = setTimeout(() => app.load().catch(() => {}), REST) // opening the window reports a failure
            if (event.pointerType === 'mouse') setLabelled(true)
          }}
          onPointerLeave={() => {
            clearTimeout(resting.current)
            setLabelled(false)
          }}
          onFocus={(event) => event.target.matches(':focus-visible') && setLabelled(true)}
          onBlur={() => setLabelled(false)}
        >
          <span ref={tileRef} className={app.bare ? 'dock__tile dock__tile--bare' : 'dock__tile'}>
            <Icon />
          </span>
        </motion.button>
        <span className="dock__dot" data-running={isRunning} />
      </motion.div>
    </>
  )
}
