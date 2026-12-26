import { useEffect, useRef, useState } from 'react'
import { linkHand } from '../../config/cursor'
import { sprites } from './pixels'
import './cursor.scss'

const QUIET = 90 // ms without a move before the mouse counts as gone or at rest
const CLICKABLE = 'a[href], button, summary, label, [role="button"]'

/** Which cursor belongs over an element, or null where the computer's own one is better. */
function cursorFor(element) {
  // Another site's page draws its own cursor.
  if (element.tagName === 'IFRAME') return null
  // The stylesheet hides the normal cursor everywhere except over text and window edges.
  if (getComputedStyle(element).cursor !== 'none') return null
  const target = element.closest(CLICKABLE)
  return target && !target.disabled ? linkHand : 'arrow'
}

/**
 * Whether the mouse, last seen at x and y, has probably gone into another site's page.
 * Browsers can run such a page apart from this one, and then nothing here is told that the mouse went in.
 */
function wentIntoFrame(x, y, stride) {
  return [...document.querySelectorAll('iframe')].some((frame) => {
    const { left, right, top, bottom } = frame.getBoundingClientRect()
    const nearX = Math.min(Math.max(x, left + 2), right - 2)
    const nearY = Math.min(Math.max(y, top + 2), bottom - 2)
    return Math.hypot(nearX - x, nearY - y) <= stride && document.elementFromPoint(nearX, nearY) === frame
  })
}

/** A pixel cursor like the one in the browser in GTA V. It only appears for a mouse, never for touch. */
export default function GameCursor() {
  const ref = useRef(null)
  const [kind, setKind] = useState(null)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const hide = () => setKind(null)
    let last = { x: 0, y: 0, stride: 0 }
    let quiet = null

    // Dialogs open in the browser's top layer, above any z-index. The cursor lives there too, and the last one in is on top.
    const cursor = ref.current
    let below
    const raise = () => {
      const dialog = document.querySelector('dialog:modal')
      if (dialog === below) return
      below = dialog
      if (cursor.matches(':popover-open')) cursor.hidePopover()
      cursor.showPopover()
    }
    const follow = (event) => {
      clearTimeout(quiet)
      const mouse = event.pointerType === 'mouse'
      root.classList.toggle('has-game-cursor', mouse)
      if (!mouse) return hide()
      raise()
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      setKind(cursorFor(event.target))

      const { clientX: x, clientY: y } = event
      const moved = Math.hypot(x - last.x, y - last.y)
      // How far the next move could reach. One move can send two events from the same spot, so those don't count as slowing down.
      const stride = moved ? Math.max(8, moved * 1.5) : last.stride
      last = { x, y, stride }
      quiet = setTimeout(() => {
        if (!wentIntoFrame(x, y, stride)) return
        root.classList.remove('has-game-cursor') // in case the mouse only stopped beside it
        hide()
      }, QUIET)
    }
    const press = (event) => setPressed(event.type === 'pointerdown')
    const leave = (event) => !event.relatedTarget && hide()

    const listeners = { pointermove: follow, pointerover: follow, pointerdown: press, pointerup: press, pointercancel: press, pointerout: leave, toggle: raise }
    // Captured, so nothing on the page can keep a move from the cursor.
    Object.entries(listeners).forEach(([type, listener]) => window.addEventListener(type, listener, true))
    return () => {
      clearTimeout(quiet)
      Object.entries(listeners).forEach(([type, listener]) => window.removeEventListener(type, listener, true))
      root.classList.remove('has-game-cursor')
    }
  }, [])

  const sprite = sprites[kind]
  return (
    <div ref={ref} className="game-cursor" popover="manual" aria-hidden>
      {sprite && (
        <svg
          key={kind}
          data-kind={kind}
          data-pressed={pressed}
          viewBox={`0 0 ${sprite.width} ${sprite.height}`}
          style={{ '--columns': sprite.width, '--tip-x': sprite.tip[0], '--tip-y': sprite.tip[1] }}
        >
          <path d={sprite.fill} fill="#fff" />
          <path d={sprite.line} fill="#000" />
        </svg>
      )}
    </div>
  )
}
