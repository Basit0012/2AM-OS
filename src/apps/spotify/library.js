import playlist from '../../config/playlist.json'

const { songs } = playlist

const SHELF_MINIMUM = 4 // songs an artist needs before they get a place in the library

const sizes = { small: '4851', middle: '1e02' } // 64 and 300 pixels
export const coverOf = (song, size = 'small') => `https://i.scdn.co/image/ab67616d0000${sizes[size]}${song.cover}`

export const clock = (seconds) => {
  const whole = Math.max(0, Math.floor(seconds))
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

export const totalTime = (list) => {
  const minutes = Math.round(list.reduce((sum, song) => sum + song.seconds, 0) / 60)
  const hours = Math.floor(minutes / 60)
  return hours ? `${hours} hr ${minutes % 60} min` : `${minutes} min`
}

const byArtist = (name) => songs.filter((song) => song.artists.includes(name))

/** The artists who turn up most, busiest first. */
export const topArtists = [...new Set(songs.flatMap((song) => song.artists))]
  .map((name) => ({ name, songs: byArtist(name) }))
  .filter((artist) => artist.songs.length >= SHELF_MINIMUM)
  .sort((a, b) => b.songs.length - a.songs.length)

export const search = (words) => {
  const wanted = words.toLowerCase().split(/\s+/).filter(Boolean)
  return songs.filter((song) => {
    const text = [song.title, ...song.artists].join(' ').toLowerCase()
    return wanted.every((word) => text.includes(word))
  })
}

export const shuffled = (list, first) => {
  const rest = list.filter((song) => song !== first)
  for (let i = rest.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j], rest[i]]
  }
  return first ? [first, ...rest] : rest
}
