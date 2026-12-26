import { useLayoutEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useTrash } from '../../context/trashContext'
import { useWindows } from '../../context/windowsContext'

const FORGIVENESS = 14 // px around the bin that still count as a hit
const EDGE = 8

const centreOf = (node) => {
  const box = node.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

/**
 * A file on the desktop. One click selects, two open. A tap or the Enter key opens straight away.
 * It can be dragged anywhere, and into the Trash. The Delete key throws it away too.
 */
export default function DesktopIcon({ file, selected, onSelect, fromTrash }) {
  const { open, getDockIcon } = useWindows()
  const { throwAway, setHovering } = useTrash()
  const reducedMotion = useReducedMotion()
  const nodeRef = useRef(null)
  const wasDragged = useRef(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const scale = useMotionValue(1)
  const rotate = useMotionValue(0)
  const opacity = useMotionValue(1)
  const Icon = file.icon

  /** How far the file is from the bin. */
  const wayToBin = () => {
    const bin = getDockIcon('trash')
    if (!bin) return { x: 0, y: 0 }
    const from = centreOf(nodeRef.current)
    const to = centreOf(bin)
    return { x: to.x - from.x, y: to.y - from.y }
  }

  // Back from the Trash: jump out of the bin and land in the old place.
  useLayoutEffect(() => {
    if (!fromTrash || reducedMotion) return
    const bin = getDockIcon('trash')
    if (!bin) return
    const from = centreOf(nodeRef.current)
    const to = centreOf(bin)
    x.set(to.x - from.x)
    y.set(to.y - from.y)
    scale.set(0.15)
    rotate.set(-200)
    const landing = { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
    const moves = [
      animate(x, 0, landing),
      animate(y, 0, { duration: 0.75, ease: [0.3, 1.35, 0.5, 1] }),
      animate(scale, 1, landing),
      animate(rotate, 0, landing),
    ]
    return () => moves.forEach((move) => move.stop())
  }, [fromTrash, reducedMotion, getDockIcon, x, y, scale, rotate])

  const isOverTrash = ({ x: left, y: top }) => {
    const bin = getDockIcon('trash')?.getBoundingClientRect()
    if (
      bin &&
      left > bin.left - FORGIVENESS &&
      left < bin.right + FORGIVENESS &&
      top > bin.top - FORGIVENESS &&
      top < bin.bottom + FORGIVENESS
    ) {
      return true
    }
    // An open Trash window works as well, unless another window covers it.
    const under = document.elementsFromPoint(left, top).find((node) => !nodeRef.current.contains(node))
    return Boolean(under?.closest('[data-trash]'))
  }

  const throwInBin = async () => {
    if (!reducedMotion) {
      const way = wayToBin()
      const fall = { duration: 0.38, ease: [0.5, 0, 0.85, 0.5] }
      await Promise.all([
        animate(x, x.get() + way.x, { duration: 0.38, ease: 'easeOut' }),
        animate(y, y.get() + way.y, fall),
        animate(scale, 0.12, fall),
        animate(rotate, 160, fall),
        animate(opacity, 0, { duration: 0.1, delay: 0.3 }),
      ])
    }
    setHovering(false)
    throwAway(file.id)
  }

  /** Nudges a file that was let go past the edge back into view. */
  const keepOnScreen = () => {
    const box = nodeRef.current.getBoundingClientRect()
    const nudge = (start, end, limit) => (start < EDGE ? EDGE - start : end > limit - EDGE ? limit - EDGE - end : 0)
    const spring = { type: 'spring', stiffness: 400, damping: 30 }
    const dx = nudge(box.left, box.right, window.innerWidth)
    const dy = nudge(box.top - 32, box.bottom, window.innerHeight) // 32 is the menu bar
    if (dx) animate(x, x.get() + dx, spring)
    if (dy) animate(y, y.get() + dy, spring)
  }

  const onClick = (event) => {
    if (wasDragged.current) return
    onSelect()
    const fromKeyboard = event.detail === 0
    if (fromKeyboard || window.matchMedia('(pointer: coarse)').matches) open(file.opens)
  }

  return (
    <motion.button
      ref={nodeRef}
      type="button"
      className={selected ? 'desktop-icon is-selected' : 'desktop-icon'}
      style={{ x, y, scale, rotate, opacity }}
      drag
      dragMomentum={false}
      whileDrag={{ zIndex: 5 }}
      onPointerDown={() => {
        wasDragged.current = false
      }}
      onDragStart={() => {
        wasDragged.current = true
        onSelect()
      }}
      onDrag={(_, info) => setHovering(isOverTrash(info.point))}
      onDragEnd={(_, info) => (isOverTrash(info.point) ? throwInBin() : keepOnScreen())}
      onClick={onClick}
      onDoubleClick={() => open(file.opens)}
      onKeyDown={(event) => {
        if (event.key === 'Delete' || event.key === 'Backspace') throwInBin()
      }}
    >
      <span className="desktop-icon__picture">
        <Icon />
      </span>
      <span className="desktop-icon__label">{file.label}</span>
    </motion.button>
  )
}
