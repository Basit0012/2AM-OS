import { BsClock, BsPauseFill, BsPlayFill } from 'react-icons/bs'
import { clock, coverOf } from './library'

export default function TrackList({ songs, current, playing, onPick }) {
  return (
    <div className="tracks">
      <div className="tracks__head" aria-hidden>
        <span>#</span>
        <span>Title</span>
        <BsClock />
      </div>
      <ol>
        {songs.map((song, index) => {
          const isCurrent = song === current
          const isPlaying = isCurrent && playing
          return (
            <li key={`${song.id}-${index}`}> {/* a playlist can hold a song twice */}
              <button
                type="button"
                className="track"
                aria-current={isCurrent || undefined}
                aria-label={`${isPlaying ? 'Pause' : 'Play'} ${song.title} by ${song.artists.join(', ')}`}
                onClick={() => onPick(song)}
              >
                <span className="track__number">
                  <span className="track__rest">{isPlaying ? <Bars /> : index + 1}</span>
                  {isPlaying ? <BsPauseFill className="track__hover" /> : <BsPlayFill className="track__hover" />}
                </span>
                <img src={coverOf(song)} alt="" width="40" height="40" loading="lazy" />
                <span className="track__text">
                  <span className="track__title">{song.title}</span>
                  <span className="track__artists">
                    {song.explicit && <abbr title="Explicit">E</abbr>}
                    {song.artists.join(', ')}
                  </span>
                </span>
                <span className="track__time">{clock(song.seconds)}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

const Bars = () => (
  <span className="bars">
    <i />
    <i />
    <i />
    <i />
  </span>
)
