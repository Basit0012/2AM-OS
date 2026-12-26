import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'

function MenuList({ items, onClose }) {
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current.focus({ preventScroll: true })
  }, [])

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const options = [...listRef.current.querySelectorAll('button:not(:disabled)')]
    const index = options.indexOf(document.activeElement)
    const next = event.key === 'ArrowDown' ? index + 1 : index <= 0 ? options.length - 1 : index - 1
    options[next % options.length]?.focus()
  }

  const choose = (action) => {
    onClose()
    action()
  }

  return (
    <motion.ul
      ref={listRef}
      className="menu"
      role="menu"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      initial={{ opacity: 0, scale: 0.96, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
    >
      {items.map((item, index) =>
        item.divider ? (
          <li key={index} role="separator" className="menu__divider" />
        ) : (
          <li key={item.label} role="none">
            <button
              type="button"
              role="menuitem"
              className="menu__item"
              disabled={!item.action}
              onClick={() => choose(item.action)}
              onPointerEnter={(event) => event.currentTarget.focus({ preventScroll: true })}
            >
              <span className="menu__check" aria-hidden>
                {item.checked && '✓'}
              </span>
              {item.label}
            </button>
          </li>
        ),
      )}
    </motion.ul>
  )
}

export default function Menu({ open, ...props }) {
  return <AnimatePresence>{open && <MenuList {...props} />}</AnimatePresence>
}
