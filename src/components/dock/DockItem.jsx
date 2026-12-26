import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useWindows } from '../../context/windowsContext'

const REACH = 150 // how far from the pointer, in px, icons still grow
const GROWTH = 1.5

const itemVariants = {
  hidden: { y: 70, opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 320, damping: 19 } },
}

export default function DockItem({ app, size, pointerX }) {
  const { windows, setDockIcon, open } = useWindows()
  const reducedMotion = useReducedMotion()
  const slotRef = useRef(null)
  const tileRef = useRef(null)
  const [labelled, setLabelled] = useState(false)

  const isRunning = windows.some((win) => win.id === app.id)
  const Icon = app.icon

  const targetSize = useTransform(pointerX, (x) => {
    if (x === Infinity || reducedMotion || !slotRef.current) return size
    const box = slotRef.current.getBoundingClientRect()
    const distance = Math.abs(x - (box.left + box.width / 2))
    if (distance >= REACH) return size
    // A cosine falloff has no corners, so growth starts and ends gently.
    return size * (1 + (GROWTH - 1) * Math.cos((distance / REACH) * (Math.PI / 2)))
  })
  const springSize = useSpring(targetSize, { stiffness: 380, damping: 28, mass: 0.25 })

  useEffect(() => {
    setDockIcon(app.id, tileRef.current)
    return () => setDockIcon(app.id, null)
  }, [app.id, setDockIcon])

  const launch = () => {
    if (!isRunning && !reducedMotion) {
      animate(tileRef.current, { y: [0, -24, 0, -9, 0] }, { duration: 0.75, times: [0, 0.3, 0.6, 0.8, 1], ease: 'easeInOut' })
    }
    if (app.component) open(app.id)
  }

  const isWebLink = app.href?.startsWith('http')
  const Control = app.href ? 'a' : 'button'
  const controlProps = app.href
    ? { href: app.href, ...(isWebLink && { target: '_blank', rel: 'noreferrer' }) }
    : { type: 'button' }

  return (
    <motion.div className="dock__slot" ref={slotRef} variants={itemVariants} style={{ width: springSize, height: springSize }}>
      <AnimatePresence>
        {labelled && (
          <motion.span
            className="dock__label"
            aria-hidden
            initial={{ opacity: 0, y: 6, x: '-50%', scale: 0.92 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, x: '-50%', transition: { duration: 0.1 } }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {app.label}
          </motion.span>
        )}
      </AnimatePresence>
      <Control
        {...controlProps}
        className="dock__button"
        aria-label={isRunning ? `${app.label}, running` : app.label}
        onClick={launch}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setLabelled(true)}
        onPointerLeave={() => setLabelled(false)}
        onFocus={(event) => event.target.matches(':focus-visible') && setLabelled(true)}
        onBlur={() => setLabelled(false)}
      >
        <span ref={tileRef} className="dock__tile">
          <Icon />
        </span>
      </Control>
      <span className="dock__dot" data-running={isRunning} />
    </motion.div>
  )
}
