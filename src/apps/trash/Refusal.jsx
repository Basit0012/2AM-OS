import { useEffect, useId, useRef } from 'react'
import { animate, useReducedMotion } from 'motion/react'

/** The alert that says no. It pops up once, then shakes its head each time the visitor insists. */
export default function Refusal({ icon: Icon, roast, attempt, onKeep, onInsist }) {
  const dialogRef = useRef(null)
  const cardRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const id = useId()

  useEffect(() => {
    dialogRef.current.showModal()
  }, [])

  useEffect(() => {
    const card = cardRef.current
    if (reducedMotion) return
    const move =
      attempt === 0
        ? animate(card, { opacity: [0, 1], scale: [0.7, 1], y: [24, 0] }, { type: 'spring', stiffness: 420, damping: 20 })
        : animate(card, { x: [0, -16, 14, -10, 7, -3, 0] }, { duration: 0.45, ease: 'easeInOut' })
    return () => move.complete()
  }, [attempt, reducedMotion])

  return (
    <dialog
      ref={dialogRef}
      className="refusal"
      role="alertdialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      onCancel={(event) => {
        event.preventDefault()
        onKeep()
      }}
    >
      <div ref={cardRef} className="refusal__card">
        <span className="refusal__icon">
          <Icon />
        </span>
        <div aria-live="polite">
          <h2 id={`${id}-title`}>{roast.title}</h2>
          <p id={`${id}-text`}>{roast.text}</p>
        </div>
        <button type="button" className="push-button push-button--primary" onClick={onKeep} autoFocus>
          {roast.keep}
        </button>
        {roast.insist && (
          // It shrinks a little every time. It is losing faith in you.
          <button type="button" className="push-button" style={{ scale: 1 - attempt * 0.14 }} onClick={onInsist}>
            {roast.insist}
          </button>
        )}
      </div>
    </dialog>
  )
}
