import { AnimatePresence, motion } from 'motion/react'
import {
  BsPauseFill,
  BsPlayFill,
  BsRepeat1,
  BsShuffle,
  BsSkipEndFill,
  BsSkipStartFill,
} from 'react-icons/bs'
import { clock, coverOf } from './library'

export default function PlayerBar({ song, status, progress, shuffle, repeat, onSeek, ...on }) {
  const playing = status === 'playing' || status === 'starting'

  return (
    <footer className="player">
      <div className="player__song">
        <AnimatePresence mode="popLayout" initial={false}>
          {song && (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
            >
              <img src={coverOf(song)} alt="" width="52" height="52" />
              <p>
                <strong>{song.title}</strong>
                <span>{song.artists.join(', ')}</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="player__middle">
        <div className="player__buttons">
          <button type="button" className="player__toggle" aria-label="Shuffle" aria-pressed={shuffle} onClick={on.onShuffle}>
            <BsShuffle />
          </button>
          <button type="button" aria-label="Previous song" disabled={!song} onClick={on.onPrevious}>
            <BsSkipStartFill />
          </button>
          <motion.button
            type="button"
            className="player__play"
            aria-label={playing ? 'Pause' : 'Play'}
            data-loading={status === 'starting' || undefined}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={on.onToggle}
          >
            {playing ? <BsPauseFill /> : <BsPlayFill />}
          </motion.button>
          <button type="button" aria-label="Next song" disabled={!song} onClick={on.onNext}>
            <BsSkipEndFill />
          </button>
          <button type="button" className="player__toggle" aria-label="Repeat this song" aria-pressed={repeat} onClick={on.onRepeat}>
            <BsRepeat1 />
          </button>
        </div>
        <Progress song={song} {...progress} onSeek={onSeek} />
      </div>
    </footer>
  )
}

function Progress({ song, time, length: known, onSeek }) {
  const length = known || song?.seconds || 0 // a preview is shorter than the song

  return (
    <div className="player__progress">
      <span>{song ? clock(time) : '-:--'}</span>
      <Slider
        label="Position in song"
        max={Math.max(1, Math.floor(length))}
        value={Math.min(Math.floor(time), Math.floor(length))}
        text={`${clock(time)} of ${clock(length)}`}
        disabled={!song}
        onChange={onSeek}
      />
      <span>{song ? clock(length) : '-:--'}</span>
    </div>
  )
}

const Slider = ({ label, max, value, text, disabled, onChange }) => (
  <input
    type="range"
    className="slider"
    aria-label={label}
    aria-valuetext={text}
    min="0"
    max={max}
    value={value}
    disabled={disabled}
    style={{ '--fill': `${(value / max) * 100}%` }}
    onChange={(event) => onChange(Number(event.target.value))}
  />
)
