// Dock icons, drawn on a 100 x 100 tile. The dock rounds the corners.
import { BsGithub } from 'react-icons/bs'
import { FaLinkedinIn, FaSpotify } from 'react-icons/fa'

const Tile = ({ children }) => (
  <svg viewBox="0 0 100 100" aria-hidden>
    {children}
  </svg>
)

const Fade = ({ id, from, to }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop stopColor={from} />
    <stop offset="1" stopColor={to} />
  </linearGradient>
)

export const ProjectsIcon = () => (
  <Tile>
    <Fade id="projects-tile" from="#f6fbff" to="#c3def7" />
    <Fade id="projects-folder" from="#74c4ff" to="#2f92ee" />
    <rect width="100" height="100" fill="url(#projects-tile)" />
    <path d="M16 33a7 7 0 0 1 7-7h16a6 6 0 0 1 4 2l5 5h29a7 7 0 0 1 7 7v10H16z" fill="#1f7bd6" />
    <rect x="16" y="39" width="68" height="38" rx="7" fill="url(#projects-folder)" />
    <BsGithub x="37" y="45" size="26" color="#0f5aa8" />
  </Tile>
)

// A shield, because it keeps pages in their place, with a compass to find the way.
export const BrowserIcon = () => (
  <Tile>
    <Fade id="browser-tile" from="#fff" to="#e4e4ea" />
    <Fade id="browser-shield" from="#ff7a3d" to="#e8291c" />
    <rect width="100" height="100" fill="url(#browser-tile)" />
    <path d="M50 11 80 21v27c0 20-12 33-30 41C32 81 20 68 20 48V21z" fill="url(#browser-shield)" />
    <circle cx="50" cy="46" r="21" fill="none" stroke="#fff" strokeWidth="4" />
    <path d="M61 35 54 50 39 57 46 42z" fill="#fff" />
    <circle cx="50" cy="46" r="3" fill="#e8391f" />
  </Tile>
)

// Curly braces, because the window shows the profile as a file of code.
export const ProfileIcon = () => (
  <Tile>
    <Fade id="profile-tile" from="#4a4f5a" to="#23262d" />
    <rect width="100" height="100" fill="url(#profile-tile)" />
    <path
      d="M41 25h-4q-9 0-9 9v7q0 9-9 9 9 0 9 9v7q0 9 9 9h4M59 25h4q9 0 9 9v7q0 9 9 9-9 0-9 9v7q0 9-9 9h-4"
      fill="none"
      stroke="#8fd0ff"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="50" cy="50" r="5" fill="#fff" />
  </Tile>
)

const petals = ['#f7a11a', '#f4682a', '#e8405f', '#a455b8', '#4c78d8', '#35a5c4', '#58b957', '#c5cf2c']

export const PhotosIcon = () => (
  <Tile>
    <rect width="100" height="100" fill="#fff" />
    <g style={{ mixBlendMode: 'multiply' }}>
      {petals.map((colour, index) => (
        <rect key={colour} x="38.5" y="13" width="23" height="38" rx="11.5" fill={colour} fillOpacity="0.88" transform={`rotate(${index * 45} 50 50)`} style={{ mixBlendMode: 'multiply' }} />
      ))}
    </g>
  </Tile>
)

export const NotesIcon = () => (
  <Tile>
    <Fade id="notes-strip" from="#ffdf5e" to="#ffc31f" />
    <rect width="100" height="100" fill="#fbfaf6" />
    <rect width="100" height="27" fill="url(#notes-strip)" />
    <path d="M10 35h82" stroke="#c4c0b4" strokeWidth="2.4" strokeDasharray="0 6" strokeLinecap="round" />
    <path d="M14 52h72M14 67h72M14 82h44" stroke="#d3d0c8" strokeWidth="3" strokeLinecap="round" />
  </Tile>
)

export const ResumeIcon = () => (
  <Tile>
    <Fade id="resume-tile" from="#8d95a3" to="#525a68" />
    <rect width="100" height="100" fill="url(#resume-tile)" />
    <rect x="25" y="14" width="50" height="72" rx="4" fill="#fff" />
    <path d="M33 27h22" stroke="#2c313a" strokeWidth="5" strokeLinecap="round" />
    <path d="M33 39h34M33 48h34M33 57h20" stroke="#c6cad2" strokeWidth="3" strokeLinecap="round" />
    <rect x="42" y="63" width="42" height="20" rx="5" fill="#f0353f" />
    <text x="63" y="78" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
      PDF
    </text>
  </Tile>
)

export const SpotifyIcon = () => (
  <Tile>
    <Fade id="spotify-tile" from="#2a2a2a" to="#0d0d0d" />
    <rect width="100" height="100" fill="url(#spotify-tile)" />
    <FaSpotify x="18" y="18" size="64" color="#1ed760" />
  </Tile>
)

export const TerminalIcon = () => (
  <Tile>
    <Fade id="terminal-rim" from="#c9ccd2" to="#7d828b" />
    <rect width="100" height="100" fill="url(#terminal-rim)" />
    <rect x="5" y="5" width="90" height="90" rx="18" fill="#17191d" />
    <path d="M20 28l13 11-13 11M41 52h18" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </Tile>
)

export const CalendarIcon = () => {
  const today = new Date()
  return (
    <Tile>
      <rect width="100" height="100" fill="#fff" />
      <text x="50" y="28" textAnchor="middle" fontSize="18" fontWeight="600" fill="#f0353f">
        {today.toLocaleDateString('en-US', { weekday: 'short' })}
      </text>
      <text x="50" y="80" textAnchor="middle" fontSize="56" fontWeight="350" letterSpacing="-2" fill="#1c1c1e">
        {today.getDate()}
      </text>
    </Tile>
  )
}

export const MailIcon = () => (
  <Tile>
    <Fade id="mail-tile" from="#3dbbff" to="#0a5cf5" />
    <rect width="100" height="100" fill="url(#mail-tile)" />
    <rect x="16" y="27" width="68" height="46" rx="8" fill="#fff" />
    <path d="M20 32l25 22a7.5 7.5 0 0 0 10 0l25-22M20 69l20-19M80 69L60 50" stroke="#4aa3ff" strokeWidth="3" strokeLinecap="round" fill="none" />
  </Tile>
)

export const LinkedInIcon = () => (
  <Tile>
    <Fade id="linkedin-tile" from="#1a7fdd" to="#0a5cad" />
    <rect width="100" height="100" fill="url(#linkedin-tile)" />
    <FaLinkedinIn x="24" y="22" size="52" color="#fff" />
  </Tile>
)

// The two below sit on the desktop, so they have a shape of their own instead of a tile.
export const FolderIcon = () => (
  <Tile>
    <Fade id="folder-front" from="#7fcbff" to="#3b9df2" />
    <path d="M6 26a7 7 0 0 1 7-7h22a7 7 0 0 1 5 2l6 6h41a7 7 0 0 1 7 7v14H6z" fill="#2b86dd" />
    <rect x="6" y="34" width="88" height="50" rx="7" fill="url(#folder-front)" />
    <path d="M13 34.5h74" stroke="#b5e1ff" strokeWidth="1.5" strokeLinecap="round" />
  </Tile>
)

export const DocumentIcon = () => (
  <Tile>
    <path d="M20 8h42l20 20v62a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#fff" />
    <path d="M62 8l20 20H66a4 4 0 0 1-4-4z" fill="#cfd4dc" />
    <path d="M27 26h22" stroke="#2c313a" strokeWidth="5" strokeLinecap="round" />
    <path d="M27 38h42M27 47h42M27 56h28" stroke="#c6cad2" strokeWidth="3" strokeLinecap="round" />
    <text x="49" y="83" textAnchor="middle" fontSize="17" fontWeight="700" fill="#e0303a">
      PDF
    </text>
  </Tile>
)

export const SkillsIcon = () => (
  <span className="stacked-icon">
    <FolderIcon />
    <svg viewBox="0 0 100 100" aria-hidden>
      <path d="M38 48L26 59l12 11M62 48l12 11-12 11M54 45l-8 28" fill="none" stroke="#1668b8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)
