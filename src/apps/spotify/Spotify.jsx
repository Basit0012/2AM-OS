import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { BsCollectionPlay, BsHouseDoorFill, BsPauseFill, BsPlayFill, BsSearch } from 'react-icons/bs'
import '@fontsource-variable/figtree/wght.css'
import playlist from '../../config/playlist.json'
import { profile } from '../../config/profile'
import { coverOf, search, shuffled, topArtists, totalTime } from './library'
import PlayerBar from './PlayerBar'
import TrackList from './TrackList'
import { useSpotify } from './useSpotify'
import './spotify.scss'

const { name: playlistName, songs } = playlist
const PLAYLIST_LINK = `https://open.spotify.com/playlist/${profile.spotifyPlaylist}`
const uriOf = (song) => `spotify:track:${song.id}`
const shelves = ['Playlists', 'Artists']

/** The look of the Spotify app around Spotify's own player, which does the playing. */
export default function Spotify({ isActive }) {
  const [artist, setArtist] = useState(null) // null shows the whole playlist
  const [shelf, setShelf] = useState(null) // null shows both
  const [words, setWords] = useState('')
  const [source, setSource] = useState(songs) // the list the current song was picked from
  const [queue, setQueue] = useState(songs)
  const [song, setSong] = useState(null)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const mainRef = useRef(null)

  const { hostRef, status, progress, controls } = useSpotify({
    first: uriOf(songs[0]),
    onEnd: () => (repeat ? start(song ?? songs[0]) : step(1)),
  })
  const playing = status === 'playing'
  const busy = playing || status === 'starting'
  // Pressing play in Spotify's own player starts the first song.
  const current = song ?? (busy || status === 'paused' ? songs[0] : null)

  const searching = words.trim() !== ''
  const list = topArtists.find(({ name }) => name === artist)?.songs ?? songs
  const shown = searching ? search(words) : list
  const listPlaying = busy && source === shown

  function start(next) {
    setSong(next)
    controls.load(uriOf(next))
  }

  function step(by) {
    start(queue[(queue.indexOf(current) + by + queue.length) % queue.length])
  }

  // The queue goes round, so the song after the last one is the first.
  const at = queue.indexOf(current)
  const upcoming = [1, 2, 3].map((by) => queue[(at + by) % queue.length])

  const playFrom = (from, first) => {
    const order = shuffle ? shuffled(from, first) : from
    setSource(from)
    setQueue(order)
    start(first ?? order[0])
  }

  const toggle = () => {
    if (!current) playFrom(shown.length ? shown : songs)
    else if (busy) controls.pause()
    else controls.resume()
  }

  const pick = (picked) => (picked === current ? toggle() : playFrom(shown, picked))
  const previous = () => (progress.time > 3 ? controls.seek(0) : step(-1))

  const toggleShuffle = () => {
    setShuffle(!shuffle)
    setQueue(shuffle ? source : shuffled(source, current))
  }

  const show = (name) => {
    setArtist(name)
    setWords('')
    mainRef.current.scrollTo({ top: 0 })
  }

  // Space plays and pauses, as it does in Spotify, unless it is meant for a button or the search box.
  const pressSpace = useEffectEvent((event) => {
    if (event.key !== ' ' || event.target.closest('button, input, a')) return
    event.preventDefault()
    toggle()
  })
  useEffect(() => {
    if (!isActive) return
    const listen = (event) => pressSpace(event)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [isActive])

  return (
    <div className="spotify" style={{ '--tint': playlist.colour }}>
      <div className="spotify__layout">
        <header className="spotify__top">
          <button type="button" className="spotify__home" aria-label="Back to the playlist" onClick={() => show(null)}>
            <BsHouseDoorFill />
          </button>
          <label className="spotify__search">
            <BsSearch aria-hidden />
            <input
              type="search"
              aria-label="Search the playlist"
              placeholder="What do you want to play?"
              value={words}
              onChange={(event) => setWords(event.target.value)}
            />
          </label>
          <a className="spotify__open" href={PLAYLIST_LINK} target="_blank" rel="noreferrer">
            Open in Spotify
          </a>
        </header>

        <nav className="library" aria-label="Your library">
          <h2>
            <BsCollectionPlay aria-hidden /> Your Library
          </h2>
          <div className="library__shelves">
            {shelves.map((name) => (
              <button key={name} type="button" aria-pressed={shelf === name} onClick={() => setShelf(shelf === name ? null : name)}>
                {name}
              </button>
            ))}
          </div>
          <ul>
            {shelf !== 'Artists' && (
              <li>
                <LibraryItem
                  current={!artist && !searching}
                  onClick={() => show(null)}
                  name={playlistName}
                  detail={`Playlist, ${songs.length} songs`}
                  picture={playlist.cover}
                />
              </li>
            )}
            {shelf !== 'Playlists' &&
              topArtists.map(({ name, songs: theirs }) => (
                <li key={name}>
                  <LibraryItem
                    round
                    current={artist === name && !searching}
                    onClick={() => show(name)}
                    name={name}
                    detail={`Artist, ${theirs.length} songs`}
                    picture={coverOf(theirs[0], 'middle')}
                  />
                </li>
              ))}
          </ul>
        </nav>

        <main className="spotify__main" ref={mainRef}>
          <motion.div
            key={searching ? 'search' : (artist ?? 'playlist')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {searching ? (
              <h1 className="spotify__results">
                {shown.length ? 'Songs' : `Nothing called “${words.trim()}” in this playlist`}
              </h1>
            ) : (
              <div className="hero">
                <img className={`hero__cover ${artist ? 'is-round' : ''}`} src={artist ? coverOf(list[0], 'middle') : playlist.cover} alt="" />
                <div>
                  <p>{artist ? 'Artist' : 'Public Playlist'}</p>
                  <h1>{artist ?? playlistName}</h1>
                  <p>
                    {!artist && <strong>{profile.name}, </strong>}
                    {list.length} songs, {totalTime(list)}
                  </p>
                </div>
              </div>
            )}
            {shown.length > 0 && (
              <>
                {!searching && (
                  <div className="spotify__actions">
                    <motion.button
                      type="button"
                      className="spotify__play"
                      aria-label={listPlaying ? 'Pause' : `Play ${artist ?? playlistName}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => (source === shown && current ? toggle() : playFrom(shown))}
                    >
                      {listPlaying ? <BsPauseFill /> : <BsPlayFill />}
                    </motion.button>
                    <p>Full songs if you’re logged in to Spotify in this browser, short previews if not.</p>
                  </div>
                )}
                <TrackList songs={shown} current={current} playing={playing} onPick={pick} />
              </>
            )}
          </motion.div>
        </main>

        <aside className="now" aria-label="Spotify’s player">
          <div className="now__player" ref={hostRef}>
            {status === 'loading' && <p>Loading Spotify…</p>}
            {status === 'offline' && (
              <div role="alert">
                <p>Spotify didn’t load. Check your connection or ad blocker.</p>
                <button type="button" onClick={controls.retry}>
                  Try again
                </button>
              </div>
            )}
          </div>
          <div className="now__next">
            <h2>Next in queue</h2>
            <ul>
              {upcoming.map((next, index) => (
                <li key={`${next.id}-${index}`}>
                  <LibraryItem onClick={() => start(next)} name={next.title} detail={next.artists.join(', ')} picture={coverOf(next)} />
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <PlayerBar
          song={current}
          status={status}
          progress={progress}
          shuffle={shuffle}
          repeat={repeat}
          onSeek={controls.seek}
          onToggle={toggle}
          onNext={() => step(1)}
          onPrevious={previous}
          onShuffle={toggleShuffle}
          onRepeat={() => setRepeat(!repeat)}
        />
      </div>
    </div>
  )
}

const LibraryItem = ({ current, onClick, name, detail, picture, round }) => (
  <button type="button" className="library__item" aria-current={current || undefined} onClick={onClick}>
    <img className={round ? 'is-round' : undefined} src={picture} alt="" width="48" height="48" />
    <span>
      <strong>{name}</strong>
      <small>{detail}</small>
    </span>
  </button>
)
