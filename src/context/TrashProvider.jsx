import { useMemo, useState } from 'react'
import { TrashContext } from './trashContext'

/** Which desktop files are in the Trash. Nothing is ever deleted, whatever the visitor tries. */
export default function TrashProvider({ children }) {
  const [trashed, setTrashed] = useState([]) // file ids, oldest first
  const [restored, setRestored] = useState([]) // files that have come back, so they can fly out of the bin
  const [hovering, setHovering] = useState(false) // a file is being held over the bin

  const value = useMemo(
    () => ({
      trashed,
      restored,
      hovering,
      setHovering,
      throwAway: (id) => setTrashed((ids) => (ids.includes(id) ? ids : [...ids, id])),
      putBack: (ids) => {
        setRestored((before) => [...new Set([...before, ...ids])])
        setTrashed((before) => before.filter((id) => !ids.includes(id)))
      },
    }),
    [trashed, restored, hovering],
  )

  return <TrashContext value={value}>{children}</TrashContext>
}
