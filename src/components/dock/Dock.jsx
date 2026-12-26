import { motion, useMotionValue } from 'motion/react'
import { apps, linkApps, windowApps } from '../../config/apps'
import { useViewport } from '../../hooks/useViewport'
import DockItem from './DockItem'
import './dock.scss'

const ICON_SIZE = 56

const dockVariants = {
  hidden: { y: 130 },
  shown: {
    y: 0,
    transition: { type: 'spring', stiffness: 170, damping: 22, delay: 0.25, delayChildren: 0.4, staggerChildren: 0.05 },
  },
}

export default function Dock({ ready }) {
  const pointerX = useMotionValue(Infinity)
  const { width, isMobile } = useViewport()

  // On phones, shrink the icons until all of them fit.
  const fitted = Math.floor((width - 84) / apps.length)
  const iconSize = isMobile ? Math.min(52, fitted) : ICON_SIZE

  const renderItem = (app) => <DockItem key={app.id} app={app} size={iconSize} pointerX={pointerX} />

  return (
    <footer className="dock-area">
      <motion.nav
        className="dock"
        aria-label="Dock"
        style={{ '--icon': `${iconSize}px` }}
        variants={dockVariants}
        initial={false}
        animate={ready ? 'shown' : 'hidden'}
        onPointerMove={(event) => event.pointerType === 'mouse' && pointerX.set(event.clientX)}
        onPointerLeave={() => pointerX.set(Infinity)}
      >
        {windowApps.map(renderItem)}
        <span className="dock__divider" />
        {linkApps.map(renderItem)}
      </motion.nav>
    </footer>
  )
}
