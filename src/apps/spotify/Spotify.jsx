import { useState } from 'react'
import { BsSpotify } from 'react-icons/bs'
import { profile } from '../../config/profile'
import './spotify.scss'

const PLAYER = `https://open.spotify.com/embed/playlist/${profile.spotifyPlaylist}?theme=0`
const PLAYLIST = `https://open.spotify.com/playlist/${profile.spotifyPlaylist}`

export default function Spotify() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="spotify" data-loaded={loaded}>
      <div className="spotify__player">
        <p className="spotify__loading" aria-hidden={loaded}>
          <BsSpotify aria-hidden />
          Loading playlist…
        </p>
        <iframe
          src={PLAYER}
          title="Spotify playlist"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div className="spotify__bar">
        <p>Spotify plays short previews here unless you’re signed in.</p>
        <a className="push-button" href={PLAYLIST} target="_blank" rel="noreferrer">
          Open in Spotify
        </a>
      </div>
    </div>
  )
}
