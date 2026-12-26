import { AnimatePresence, motion } from 'motion/react'
import { apps } from '../../config/apps'
import { useWindows } from '../../context/windowsContext'
import Dock from '../dock/Dock'
import MenuBar from '../menubar/MenuBar'
import MacWindow from '../window/MacWindow'
import DesktopIcons from './DesktopIcons'
import './desktop.scss'

export default function Desktop({ ready, onRestart }) {
  const { windows } = useWindows()

  return (
    <main className="desktop" inert={!ready}>
      <motion.div
        className="desktop__wallpaper"
        initial={false}
        animate={{ scale: ready ? 1 : 1.08 }}
        transition={{ duration: ready ? 1.6 : 0, ease: [0.22, 1, 0.36, 1] }}
      />
      <MenuBar ready={ready} onRestart={onRestart} />
      <DesktopIcons ready={ready} />
      <div className="desktop__windows">
        {/* Kept in registry order and stacked with z-index: moving an iframe in the DOM reloads it. */}
        <AnimatePresence>
          {apps.map((app) => {
            const index = windows.findIndex((win) => win.id === app.id)
            return index === -1 ? null : (
              <MacWindow key={app.id} app={app} win={windows[index]} zIndex={index + 1} />
            )
          })}
        </AnimatePresence>
      </div>
      <Dock ready={ready} />
    </main>
  )
}
