// Copies the songs of my public Spotify playlist into src/config/playlist.json. It runs before every build.
// If Spotify can't be reached or answers in a new way, the songs already in the file stay.
import { readFile, writeFile } from 'node:fs/promises'

const FILE = new URL('../src/config/playlist.json', import.meta.url)
const AT_ONCE = 6

const get = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(15_000) })
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return response
}

// A picture's name is a size followed by the picture's own code, which is the same for every size.
const coverOf = async (id) => {
  const { thumbnail_url: url } = await (await get(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${id}`)).json()
  return url.match(/ab67616d0000[0-9a-f]{4}([0-9a-f]+)$/)[1]
}

async function update(before) {
  const profile = await readFile(new URL('../src/config/profile.js', import.meta.url), 'utf8')
  const playlist = profile.match(/spotifyPlaylist: '(\w+)'/)[1]
  const page = await (await get(`https://open.spotify.com/embed/playlist/${playlist}`)).text()
  const { entity } = JSON.parse(page.match(/id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)[1]).props.pageProps.state.data
  const { red, green, blue } = entity.visualIdentity.backgroundBase

  const covers = new Map(before.songs?.map(({ id, cover }) => [id, cover]))
  const tracks = entity.trackList.filter(({ uri }) => uri.startsWith('spotify:track:'))
  const missing = tracks.map(({ uri }) => uri.split(':')[2]).filter((id) => !covers.has(id))
  while (missing.length) {
    await Promise.all(missing.splice(0, AT_ONCE).map(async (id) => covers.set(id, await coverOf(id))))
  }

  const songs = tracks.map(({ uri, title, subtitle, duration, isExplicit }) => {
    const id = uri.split(':')[2]
    return {
      id,
      title,
      artists: subtitle.split(/,\s*/),
      seconds: Math.round(duration / 1000),
      cover: covers.get(id),
      ...(isExplicit && { explicit: true }),
    }
  })
  if (!songs.length) throw new Error('the playlist came back empty')
  return { name: entity.name, cover: entity.coverArt.sources[0].url, colour: `rgb(${red} ${green} ${blue})`, songs }
}

const before = JSON.parse(await readFile(FILE, 'utf8').catch(() => '{}'))
try {
  const after = await update(before)
  await writeFile(FILE, `${JSON.stringify(after, null, 2)}\n`)
  console.log(`Playlist: ${after.songs.length} songs`)
} catch (error) {
  if (!before.songs) throw error
  console.warn(`Playlist not updated, keeping ${before.songs.length} songs: ${error.message}`)
}
