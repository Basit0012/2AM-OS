import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { BsChevronLeft, BsPinAngleFill, BsSearch } from 'react-icons/bs'
import { notes } from '../../config/notes'
import { useWindows } from '../../context/windowsContext'
import NoteLine from './NoteLine'
import { find, preview } from './text'
import './notes.scss'
import './posters/posters.scss'

/** Laid out like Notes on a Mac: the list on one side, the open note on the other. Narrow windows show one at a time. */
export default function Notes() {
  const { open } = useWindows()
  const [noteId, setNoteId] = useState(notes[0].id)
  const [reading, setReading] = useState(false) // only matters in a narrow window
  const [words, setWords] = useState('')
  const [seen, setSeen] = useState(() => new Set())
  const pageRef = useRef(null)

  const note = notes.find(({ id }) => id === noteId)
  const shown = find(notes, words)

  const read = (id) => {
    setNoteId(id)
    setReading(true)
    pageRef.current.scrollTo({ top: 0 })
  }

  const tick = (item) =>
    setSeen((before) => {
      const after = new Set(before)
      if (!after.delete(item)) after.add(item)
      return after
    })

  return (
    <div className="notes">
      <div className="notes__layout" data-reading={reading}>
        <nav className="notes__list" aria-label="Notes">
          <label className="notes__search">
            <BsSearch aria-hidden />
            <input type="search" aria-label="Search notes" placeholder="Search" value={words} onChange={(event) => setWords(event.target.value)} />
          </label>
          <ul>
            {shown.map(({ id, title, pinned, lines }) => (
              <li key={id}>
                <button type="button" aria-current={id === noteId || undefined} onClick={() => read(id)}>
                  <strong>
                    {title}
                    {pinned && <BsPinAngleFill aria-label="Pinned" />}
                  </strong>
                  <span>{preview(lines)}</span>
                </button>
              </li>
            ))}
          </ul>
          {!shown.length && <p className="notes__none">No notes mention “{words.trim()}”.</p>}
        </nav>

        <article className="notes__page" ref={pageRef}>
          <button type="button" className="notes__back" onClick={() => setReading(false)}>
            <BsChevronLeft aria-hidden /> Notes
          </button>
          <motion.div key={note.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: 'easeOut' }}>
            <h1>{note.title}</h1>
            {note.lines.map((line, index) => (
              <NoteLine key={index} line={line} seen={seen} onTick={tick} onOpen={open} />
            ))}
          </motion.div>
        </article>
      </div>
    </div>
  )
}
