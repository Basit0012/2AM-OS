import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import TrashIcon from '../../components/icons/TrashIcon'
import { files } from '../../config/files'
import { roasts } from '../../config/roasts'
import { useTrash } from '../../context/trashContext'
import Refusal from './Refusal'
import './trash.scss'

export default function Trash() {
  const { trashed, putBack } = useTrash()
  const [clickedId, setClickedId] = useState(null)
  const [refusal, setRefusal] = useState(null) // { target: a file id or 'everything', attempt }

  const items = trashed.map((id) => files.find((file) => file.id === id))
  // A lone file needs no selecting.
  const selected = items.find((file) => file.id === clickedId) ?? (items.length === 1 ? items[0] : undefined)

  const refuse = (target) => setRefusal({ target, attempt: 0 })
  const lines = refusal && roasts[refusal.target]
  const roast = lines?.[refusal.attempt]

  const keep = () => {
    if (!roast.insist) putBack(refusal.target === 'everything' ? trashed : [refusal.target])
    setRefusal(null)
  }

  return (
    <div className="trash" data-trash>
      <div className="trash__bar">
        <button type="button" className="push-button" disabled={!selected} onClick={() => putBack([selected.id])}>
          Put Back
        </button>
        <button type="button" className="push-button" disabled={!selected} onClick={() => refuse(selected.id)}>
          Delete
        </button>
        <button
          type="button"
          className="push-button trash__empty-button"
          disabled={!items.length}
          onClick={() => refuse('everything')}
        >
          Empty Trash
        </button>
      </div>
      {items.length === 0 && (
        <div className="trash__nothing">
          <p>The Trash is empty.</p>
          <p>Drag something in from the desktop. Go on, see what happens.</p>
        </div>
      )}
      <ul className="trash__items">
        <AnimatePresence>
          {items.map(({ id, label, icon: Icon }) => (
            <motion.li
              key={id}
              layout
              initial={{ opacity: 0, scale: 0.4, y: -60, rotate: -25 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.4, y: -40, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 330, damping: 19 }}
            >
              <button
                type="button"
                className={selected?.id === id ? 'desktop-icon is-selected' : 'desktop-icon'}
                aria-pressed={selected?.id === id}
                onClick={() => setClickedId(id)}
                onDoubleClick={() => refuse(id)}
                onKeyDown={(event) => {
                  if (event.key === 'Delete' || event.key === 'Backspace') refuse(id)
                }}
              >
                <span className="desktop-icon__picture">
                  <Icon />
                </span>
                <span className="desktop-icon__label">{label}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {roast && (
        <Refusal
          icon={files.find((file) => file.id === refusal.target)?.icon ?? TrashIcon}
          roast={roast}
          attempt={refusal.attempt}
          onKeep={keep}
          onInsist={() => setRefusal({ ...refusal, attempt: refusal.attempt + 1 })}
        />
      )}
    </div>
  )
}
