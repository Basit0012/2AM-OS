import { useEffect, useRef, useState } from 'react'
import { linkHand } from '../../config/cursor'
import { sprites } from './pixels'
import './cursor.scss'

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

/** A pixel cursor like the one in the browser in GTA V. It only appears for a mouse, never for touch. */
export default function GameCursor() {
  const ref = useRef(null)
  const [kind, setKind] = useState(null)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const hide = () => setKind(null)
    const follow = (event) => {
      const mouse = event.pointerType === 'mouse'
      root.classList.toggle('has-game-cursor', mouse)
      if (!mouse) return hide()
      ref.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      setKind(cursorFor(event.target))
    }
    const press = (event) => setPressed(event.type === 'pointerdown')
    const leave = (event) => !event.relatedTarget && hide()

    const listeners = { pointermove: follow, pointerover: follow, pointerdown: press, pointerup: press, pointercancel: press, pointerout: leave }
    // Captured, so nothing on the page can keep a move from the cursor.
    Object.entries(listeners).forEach(([type, listener]) => window.addEventListener(type, listener, true))
    return () => {
      Object.entries(listeners).forEach(([type, listener]) => window.removeEventListener(type, listener, true))
      root.classList.remove('has-game-cursor')
    }
  }, [])

  const sprite = sprites[kind]
  return (
    <div ref={ref} className="game-cursor" aria-hidden>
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
