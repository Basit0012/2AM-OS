import { useState } from 'react'
import { motion } from 'motion/react'
import { files } from '../../config/files'
import { useTrash } from '../../context/trashContext'
import DesktopIcon from './DesktopIcon'

export default function DesktopIcons({ ready }) {
  const { trashed, restored } = useTrash()
  const [selectedId, setSelectedId] = useState(null)

  return (
    <motion.ul
      className="desktop-icons"
      aria-label="Desktop"
      initial={false}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: ready ? 0.5 : 0, delay: ready ? 0.7 : 0 }}
      onBlur={() => setSelectedId(null)}
    >
      {files.map((file) => (
        // The place stays empty while its file is in the Trash, so the others don't move.
        <li key={file.id}>
          {!trashed.includes(file.id) && (
            <DesktopIcon
              file={file}
              selected={selectedId === file.id}
              onSelect={() => setSelectedId(file.id)}
              fromTrash={restored.includes(file.id)}
            />
          )}
        </li>
      ))}
    </motion.ul>
  )
}
