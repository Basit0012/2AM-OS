import { lazy } from 'react'
import {
  BrowserIcon,
  CalendarIcon,
  LinkedInIcon,
  MailIcon,
  NotesIcon,
  PhotosIcon,
  ProfileIcon,
  ProjectsIcon,
  ResumeIcon,
  SpotifyIcon,
  TerminalIcon,
} from '../components/icons/AppIcons'
import TrashIcon from '../components/icons/TrashIcon'
import { profile } from './profile'

// The dock, menus, terminal and window manager all read this list.
// Every app opens inside the desktop, so nobody meets another site's sign-in page.
// A window's code loads when it first opens. `load` fetches it a moment earlier, as the pointer nears its icon.
const code = (load) => ({ load, component: lazy(load) })

export const apps = [
  {
    id: 'projects',
    label: 'Projects',
    title: 'Projects',
    icon: ProjectsIcon,
    size: { width: 900, height: 620 },
    ...code(() => import('../apps/projects/Projects')),
  },
  {
    id: 'browser',
    label: 'Browser',
    title: 'Browser',
    icon: BrowserIcon,
    size: { width: 980, height: 660 },
    ...code(() => import('../apps/browser/Browser')),
  },
  {
    id: 'notes',
    label: 'Notes',
    title: 'Notes',
    icon: NotesIcon,
    size: { width: 820, height: 580 },
    ...code(() => import('../apps/notes/Notes')),
  },
  {
    id: 'photos',
    label: 'Photos',
    title: 'Photos',
    icon: PhotosIcon,
    size: { width: 900, height: 620 },
    ...code(() => import('../apps/photos/Photos')),
  },
  {
    id: 'profile',
    label: 'Profile',
    title: 'profile.config.ts',
    icon: ProfileIcon,
    size: { width: 720, height: 560 },
    ...code(() => import('../apps/profile/Profile')),
  },
  {
    id: 'resume',
    label: 'Resume',
    title: 'Resume',
    icon: ResumeIcon,
    size: { width: 760, height: 640 },
    ...code(() => import('../apps/resume/Resume')),
  },
  {
    id: 'spotify',
    label: 'Spotify',
    title: 'Spotify',
    icon: SpotifyIcon,
    size: { width: 1080, height: 660 },
    ...code(() => import('../apps/spotify/Spotify')),
  },
  {
    id: 'terminal',
    label: 'Terminal',
    title: `${profile.handle} - zsh`,
    icon: TerminalIcon,
    size: { width: 720, height: 460 },
    ...code(() => import('../apps/terminal/Terminal')),
  },
  {
    id: 'calendar',
    label: 'Calendar',
    title: 'Calendar',
    icon: CalendarIcon,
    size: { width: 720, height: 440 },
    ...code(() => import('../apps/calendar/Calendar')),
  },
  {
    id: 'mail',
    label: 'Mail',
    title: 'New Message',
    icon: MailIcon,
    size: { width: 600, height: 440 },
    ...code(() => import('../apps/mail/Mail')),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    title: 'LinkedIn',
    icon: LinkedInIcon,
    size: { width: 640, height: 600 },
    ...code(() => import('../apps/linkedin/LinkedIn')),
  },
  {
    id: 'trash',
    label: 'Trash',
    title: 'Trash',
    icon: TrashIcon,
    bare: true, // a shape of its own rather than a rounded tile, set apart at the end of the dock
    size: { width: 560, height: 380 },
    ...code(() => import('../apps/trash/Trash')),
  },
]

export const getApp = (id) => apps.find((app) => app.id === id)
