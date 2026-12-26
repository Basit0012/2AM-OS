import { useState } from 'react'
import { motion } from 'motion/react'
import { useWindows } from '../../context/windowsContext'
import { DocumentIcon, FolderIcon } from '../icons/AppIcons'

const ITEMS = [
  { id: 'projects', label: 'Projects', icon: FolderIcon },
  { id: 'resume', label: 'Resume.pdf', icon: DocumentIcon },
]

/** Files on the desktop. One click selects, two open. A tap or the Enter key opens straight away. */
export default function DesktopIcons({ ready }) {
  const { open } = useWindows()
  const [selectedId, setSelectedId] = useState(null)

  const onClick = (event, id) => {
    setSelectedId(id)
    const fromKeyboard = event.detail === 0
    if (fromKeyboard || window.matchMedia('(pointer: coarse)').matches) open(id)
  }

  return (
    <motion.ul
      className="desktop-icons"
      aria-label="Desktop"
      initial={false}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: ready ? 0.5 : 0, delay: ready ? 0.7 : 0 }}
    >
      {ITEMS.map(({ id, label, icon: Icon }) => (
        <li key={id}>
          <button
            type="button"
            className={selectedId === id ? 'desktop-icon is-selected' : 'desktop-icon'}
            onClick={(event) => onClick(event, id)}
            onDoubleClick={() => open(id)}
            onBlur={() => setSelectedId(null)}
          >
            <span className="desktop-icon__picture">
              <Icon />
            </span>
            <span className="desktop-icon__label">{label}</span>
          </button>
        </li>
      ))}
    </motion.ul>
  )
}
