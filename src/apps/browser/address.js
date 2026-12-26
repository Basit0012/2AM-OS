import { portfolio, refusing, searchUrl } from '../../config/sites'

// Names like `node.js` look like a site's address but are searches.
const FILE_ENDINGS = /\.(js|jsx|ts|tsx|py|cpp|cs|css|html|json|txt|pdf|exe|zip)$/i
const SITE = /^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)*\.\p{L}{2,}(:\d+)?([/?#]\S*)?$/u

const under = (host, name) => host === name || host.endsWith(`.${name}`)
const parse = (text) => {
  try {
    return new URL(text)
  } catch {
    return null
  }
}

/** What was typed, as a web address. Anything that isn't one becomes a search. */
export function toAddress(typed) {
  const text = typed.trim()
  if (!text) return null
  if (/^youtube$/i.test(text)) return 'https://www.youtube.com/'
  if (/^(contexa:\/\/)?portfolio$/i.test(text)) return portfolio
  const written = /^https?:\/\//i.test(text) ? text : SITE.test(text) && !FILE_ENDINGS.test(text) ? `https://${text}` : null
  const url = written && parse(written)
  if (!url) return searchUrl(text)
  // This site is on https, where browsers block http frames.
  url.protocol = 'https:'
  return url.href
}

const YOUTUBE_PLAYER = 'https://www.youtube-nocookie.com/embed/'
const YOUTUBE_ID = /^[\w-]+$/

const youtubeVideo = (url) => {
  if (under(url.hostname, 'youtu.be')) return url.pathname.slice(1)
  if (!under(url.hostname, 'youtube.com')) return null
  return url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1]
}

/** YouTube's player for a video or playlist address, or null for its other pages. */
function youtubePlayer(url) {
  const video = youtubeVideo(url)
  if (video && YOUTUBE_ID.test(video)) return YOUTUBE_PLAYER + video
  const list = under(url.hostname, 'youtube.com') && url.searchParams.get('list')
  return list && YOUTUBE_ID.test(list) ? `${YOUTUBE_PLAYER}videoseries?list=${list}` : null
}

/** The address when it's a YouTube video or playlist, or null. */
export function toYoutubeAddress(typed) {
  const address = toAddress(typed)
  return address && youtubePlayer(parse(address)) ? address : null
}

/**
 * How to show an address: `src` for the frame, or a `status` of 'portfolio', 'refused', 'youtube' or 'here' when it can't be framed.
 * Some sites only allow a certain version of themselves inside another site, so those are swapped in.
 */
export function toPage(address, here = window.location.host) {
  const url = parse(address)
  if (url.protocol === 'contexa:') return { site: 'Portfolio', title: 'Portfolio', status: 'portfolio' }
  const { hostname } = url
  const site = hostname.replace(/^www\./, '')

  if (url.host === here) return { site, title: 'Contexa OS', status: 'here' }

  const player = youtubePlayer(url)
  if (player) return { site, title: 'YouTube', src: player }
  if (under(hostname, 'youtube.com')) return { site, title: 'YouTube', status: 'youtube' }

  if (site === 'google.com' && ['/', '/webhp', '/search'].includes(url.pathname)) {
    url.searchParams.set('igu', '1')
    return { site, title: url.searchParams.get('q') ?? 'Google', src: url.href, search: url.searchParams.get('q') }
  }
  if (site === 'openstreetmap.org' && !url.pathname.startsWith('/export')) {
    return { site, title: 'Maps', src: 'https://www.openstreetmap.org/export/embed.html?bbox=68,6,98,37&layer=mapnik' }
  }
  if (refusing.some((name) => under(hostname, name))) return { site, title: site, status: 'refused' }
  return { site, title: site, src: url.href }
}
