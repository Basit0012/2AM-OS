import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Rnd } from 'react-rnd'
import { useWindows } from '../../context/windowsContext'
import { useViewport } from '../../hooks/useViewport'
import AppBoundary from './AppBoundary'
import { initialFrame, keepReachable, zoomedFrame } from './frame'
import TitleBar from './TitleBar'
import { useGenie } from './useGenie'
import './window.scss'

const pointOf = (event) => event.touches?.[0] ?? event.changedTouches?.[0] ?? event
const setGesturing = (on) => document.body.classList.toggle('is-gesturing', on)

export default function MacWindow({ app, win, zIndex }) {
  const { activeId, getDockIcon, focus, minimize, toggleZoom, close } = useWindows()
  const viewport = useViewport()
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const [frame, setFrame] = useState(() => initialFrame(app.size, win.slot, viewport))
  const dragOrigin = useRef(null)
  const [gesture, setGesture] = useState(null) // 'drag' or 'resize'

  const isActive = activeId === app.id
  const isFixed = win.zoomed || viewport.isMobile
  const shown = isFixed ? zoomedFrame(viewport) : gesture ? frame : keepReachable(frame, viewport)

  const getIcon = useCallback(() => getDockIcon(app.id), [getDockIcon, app.id])
  const genieRef = useGenie({ minimized: win.minimized, getIcon, reducedMotion })

  // Keyboard focus follows the active window, unless something inside already has it.
  useEffect(() => {
    if (isActive && !sectionRef.current.contains(document.activeElement)) {
      sectionRef.current.focus({ preventScroll: true })
    }
  }, [isActive])

  useEffect(() => () => setGesturing(false), [])

  const begin = (kind) => {
    setFrame(shown)
    setGesture(kind)
    setGesturing(true)
  }
  const finish = (next) => {
    setGesture(null)
    setGesturing(false)
    setFrame(keepReachable(next, viewport))
  }

  // react-rnd adds each move to the last rendered position, so moves that arrive between renders
  // are lost and the window drifts from the pointer. Measuring from the start of the drag cannot drift.
  const startDrag = (event) => {
    const { clientX, clientY } = pointOf(event)
    dragOrigin.current = { x: shown.x - clientX, y: shown.y - clientY }
    begin('drag')
  }
  const dragged = (event) => {
    const { clientX, clientY } = pointOf(event)
    return { ...shown, x: dragOrigin.current.x + clientX, y: dragOrigin.current.y + clientY }
  }

  // Memoised so that moving a window does not re-render the app inside it.
  const content = useMemo(() => {
    const Content = app.component
    return <Content isActive={isActive} />
  }, [app, isActive])

  const classes = ['mac-window']
  if (isActive) classes.push('is-active')
  if (gesture === 'drag') classes.push('is-dragging')

  return (
    <Rnd
      className={gesture ? 'window-frame' : 'window-frame window-frame--glide'}
      style={{ zIndex, pointerEvents: win.minimized ? 'none' : 'auto' }}
      position={{ x: shown.x, y: shown.y }}
      size={{ width: shown.width, height: shown.height }}
      minWidth={viewport.isMobile ? 0 : 320}
      minHeight={viewport.isMobile ? 0 : 220}
      dragHandleClassName="title-bar"
      cancel=".title-bar__dots"
      disableDragging={isFixed}
      enableResizing={!isFixed && !win.minimized}
      onDragStart={startDrag}
      onDrag={(event) => setFrame(dragged(event))}
      onDragStop={(event) => finish(dragged(event))}
      onResizeStart={() => begin('resize')}
      onResize={(_, __, node, ___, position) =>
        setFrame({ width: node.offsetWidth, height: node.offsetHeight, ...position })
      }
      onResizeStop={(_, __, node, ___, position) =>
        finish({ width: node.offsetWidth, height: node.offsetHeight, ...position })
      }
    >
      <div ref={genieRef} className="window-genie" inert={win.minimized}>
        <motion.section
          ref={sectionRef}
          className={classes.join(' ')}
          aria-label={app.label}
          tabIndex={-1}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.18, ease: 'easeIn' }}
          onPointerDownCapture={() => focus(app.id)}
        >
          <TitleBar
            label={app.label}
            title={app.title}
            zoomed={win.zoomed}
            canZoom={!viewport.isMobile}
            onClose={() => close(app.id)}
            onMinimize={() => minimize(app.id)}
            onZoom={() => toggleZoom(app.id)}
          />
          <div className="mac-window__content">
            <AppBoundary label={app.label}>
              <Suspense fallback={null}>{content}</Suspense>
            </AppBoundary>
          </div>
        </motion.section>
      </div>
    </Rnd>
  )
}
