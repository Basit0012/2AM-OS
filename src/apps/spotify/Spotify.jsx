import { useState } from 'react'
import { BsSpotify } from 'react-icons/bs'
import { profile } from '../../config/profile'
import './spotify.scss'

export default function Spotify() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="spotify" data-loaded={loaded}>
      <p className="spotify__loading" aria-hidden={loaded}>
        <BsSpotify aria-hidden />
        Loading playlist…
      </p>
      <iframe
        src={profile.spotifyEmbed}
        title="Spotify playlist"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        onLoad={() => setLoaded(true)}
      />
    </div>
  )
}
