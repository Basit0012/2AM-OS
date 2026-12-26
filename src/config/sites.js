import { LuBriefcaseBusiness, LuGlobe, LuTelescope, LuWind } from 'react-icons/lu'
import {
  SiExcalidraw,
  SiOpenstreetmap,
  SiPhotopea,
  SiThreedotjs,
  SiWikipedia,
  SiYoutube,
} from 'react-icons/si'

// My portfolio. When it goes online, write its https address here in place of null: the tile, the address bar
// and its page in the browser then all open the real site.
const portfolioSite = null

export const portfolio = portfolioSite ?? 'contexa://portfolio'

// The tiles on the browser's start page. Each of these opens without an account. YouTube only lets single videos and
// playlists be shown, so its tile leads to a page that asks for a link.
export const shortcuts = [
  { label: 'Portfolio', url: portfolio, icon: LuBriefcaseBusiness, color: '#ffd400', ink: '#0b0b0d' },
  { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Special:Random', icon: SiWikipedia, color: '#3a3d44' },
  { label: 'YouTube', url: 'https://www.youtube.com/', icon: SiYoutube, color: '#e02020' },
  { label: 'Maps', url: 'https://www.openstreetmap.org/', icon: SiOpenstreetmap, color: '#4d8a3f' },
  { label: 'Live wind', url: 'https://earth.nullschool.net/', icon: LuWind, color: '#1c6f8c' },
  { label: 'Night sky', url: 'https://stellarium-web.org/', icon: LuTelescope, color: '#27408f' },
  { label: 'Excalidraw', url: 'https://excalidraw.com/', icon: SiExcalidraw, color: '#6a5bd6' },
  { label: 'Photopea', url: 'https://www.photopea.com/', icon: SiPhotopea, color: '#0f8274' },
  { label: 'Three.js', url: 'https://threejs.org/examples/', icon: SiThreedotjs, color: '#1d1d1f' },
]

export const fallbackIcon = LuGlobe

export const searchUrl = (words) => `https://www.google.com/search?igu=1&q=${encodeURIComponent(words)}`

// Big sites that refuse to be shown inside another site. The browser says so instead of loading an empty page.
// A name covers everything under it, so `google.com` would also cover `mail.google.com`.
export const refusing = [
  'accounts.google.com',
  'mail.google.com',
  'drive.google.com',
  'github.com',
  'instagram.com',
  'facebook.com',
  'x.com',
  'twitter.com',
  'reddit.com',
  'linkedin.com',
  'netflix.com',
  'chatgpt.com',
  'claude.ai',
  'stackoverflow.com',
  'codepen.io',
  'leetcode.com',
  'npmjs.com',
  'medium.com',
  'dev.to',
  'geeksforgeeks.org',
  'w3schools.com',
  'developer.mozilla.org',
  'news.ycombinator.com',
  'duckduckgo.com',
  'search.brave.com',
  'open.spotify.com',
  'bbc.com',
  'cricbuzz.com',
  'vercel.com',
  'metriverify-fawn.vercel.app',
]
