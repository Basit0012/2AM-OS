import { useEffect, useEffectEvent, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BsChevronLeft, BsChevronRight, BsImages, BsXLg } from 'react-icons/bs'
import { albums, photos } from '../../config/photos'
import { asset } from '../../lib/asset'
import './photos.scss'

const ALL = { id: 'all', label: 'All photos' }
const inAlbum = (id) => (id === ALL.id ? photos : photos.filter((photo) => photo.album === id))
const source = ({ id }) => asset(`/photos/${id}.webp`)

export default function Photos({ isActive }) {
  const [albumId, setAlbumId] = useState(ALL.id)
  const [openId, setOpenId] = useState(null)

  const album = albums.find(({ id }) => id === albumId) ?? ALL
  const shown = inAlbum(albumId)
  const at = shown.findIndex(({ id }) => id === openId)
  const photo = shown[at]

  const step = (by) => setOpenId(shown[(at + by + shown.length) % shown.length].id)

  const press = useEffectEvent((event) => {
    if (!photo) return
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'Escape') setOpenId(null)
  })
  useEffect(() => {
    if (!isActive) return
    const listen = (event) => press(event)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [isActive])

  const choose = (id) => {
    setOpenId(null)
    setAlbumId(id)
  }

  return (
    <div className="photos">
      <div className="photos__layout">
        <nav className="photos__albums" aria-label="Albums">
          {[ALL, ...albums].map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={id === albumId} onClick={() => choose(id)}>
              {id === ALL.id ? <BsImages aria-hidden /> : <img src={source(inAlbum(id)[0])} alt="" />}
              {label}
            </button>
          ))}
        </nav>

        <div className="photos__library">
          <header>
            <h1>{album.label}</h1>
            <p>{[album.when, `${shown.length} photos`].filter(Boolean).join(', ')}</p>
          </header>
          <motion.ul key={albumId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            {shown.map((item) => {
              const shape = item.size[0] / item.size[1]
              return (
                <li key={item.id} style={{ '--shape': shape }}>
                  <button type="button" aria-label={item.caption} onClick={() => setOpenId(item.id)}>
                    <img src={source(item)} alt="" width={item.size[0]} height={item.size[1]} />
                  </button>
                </li>
              )
            })}
          </motion.ul>
        </div>

        <AnimatePresence>
          {photo && (
            <motion.div
              className="photos__viewer"
              role="group"
              aria-label={photo.caption}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.img
                key={photo.id}
                src={source(photo)}
                alt={photo.caption}
                style={{ maxWidth: `min(100%, ${photo.size[0]}px)` }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              />
              <p aria-live="polite">{photo.caption}</p>
              <button type="button" className="photos__close" aria-label="Back to the photos" onClick={() => setOpenId(null)}>
                <BsXLg />
              </button>
              <button type="button" className="photos__step" aria-label="Previous photo" onClick={() => step(-1)}>
                <BsChevronLeft />
              </button>
              <button type="button" className="photos__step photos__step--next" aria-label="Next photo" onClick={() => step(1)}>
                <BsChevronRight />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
