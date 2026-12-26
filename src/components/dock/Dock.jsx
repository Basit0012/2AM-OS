import { motion, useTransform } from 'motion/react'
import { apps } from '../../config/apps'
import { useViewport } from '../../hooks/useViewport'
import DockItem from './DockItem'
import { dockSize } from './dockSize'
import { GROWTH, useMagnify } from './useMagnify'
import './dock.scss'

const dockVariants = {
  hidden: { y: 130 },
  shown: {
    y: 0,
    transition: { type: 'spring', stiffness: 170, damping: 22, delay: 0.25, delayChildren: 0.4, staggerChildren: 0.05 },
  },
}

export default function Dock({ ready }) {
  const { icon, columns } = dockSize(useViewport())
  const { dockRef, spread, onPointerMove, onPointerLeave } = useMagnify({ count: apps.length, size: icon })
  const left = useTransform(spread, (now) => -now.left)
  const right = useTransform(spread, (now) => -now.right)

  return (
    <footer className="dock-area">
      <motion.nav
        ref={dockRef}
        className="dock"
        aria-label="Dock"
        style={{ '--icon': `${icon}px`, '--columns': columns, '--growth': GROWTH }}
        variants={dockVariants}
        initial={false}
        animate={ready ? 'shown' : 'hidden'}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <motion.span className="dock__bar" style={{ left, right }} />
        {apps.map((app, index) => (
          <DockItem key={app.id} app={app} index={index} size={icon} spread={spread} />
        ))}
      </motion.nav>
    </footer>
  )
}
