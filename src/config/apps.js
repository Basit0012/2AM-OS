import { lazy } from 'react'
import {
  BrowserIcon,
  CalendarIcon,
  LinkedInIcon,
  MailIcon,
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
export const apps = [
  {
    id: 'projects',
    label: 'Projects',
    title: 'Projects',
    icon: ProjectsIcon,
    size: { width: 900, height: 620 },
    component: lazy(() => import('../apps/projects/Projects')),
  },
  {
    id: 'browser',
    label: 'Browser',
    title: 'Browser',
    icon: BrowserIcon,
    size: { width: 980, height: 660 },
    component: lazy(() => import('../apps/browser/Browser')),
  },
  {
    id: 'profile',
    label: 'Profile',
    title: 'profile.config.ts',
    icon: ProfileIcon,
    size: { width: 720, height: 560 },
    component: lazy(() => import('../apps/profile/Profile')),
  },
  {
    id: 'resume',
    label: 'Resume',
    title: 'Resume',
    icon: ResumeIcon,
    size: { width: 760, height: 640 },
    component: lazy(() => import('../apps/resume/Resume')),
  },
  {
    id: 'spotify',
    label: 'Spotify',
    title: 'Spotify',
    icon: SpotifyIcon,
    size: { width: 440, height: 520 },
    component: lazy(() => import('../apps/spotify/Spotify')),
  },
  {
    id: 'terminal',
    label: 'Terminal',
    title: `${profile.handle} - zsh`,
    icon: TerminalIcon,
    size: { width: 720, height: 460 },
    component: lazy(() => import('../apps/terminal/Terminal')),
  },
  {
    id: 'calendar',
    label: 'Calendar',
    title: 'Calendar',
    icon: CalendarIcon,
    size: { width: 720, height: 440 },
    component: lazy(() => import('../apps/calendar/Calendar')),
  },
  {
    id: 'mail',
    label: 'Mail',
    title: 'New Message',
    icon: MailIcon,
    size: { width: 600, height: 440 },
    component: lazy(() => import('../apps/mail/Mail')),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    title: 'LinkedIn',
    icon: LinkedInIcon,
    size: { width: 640, height: 600 },
    component: lazy(() => import('../apps/linkedin/LinkedIn')),
  },
  {
    id: 'trash',
    label: 'Trash',
    title: 'Trash',
    icon: TrashIcon,
    bare: true, // a shape of its own rather than a rounded tile, set apart at the end of the dock
    size: { width: 560, height: 380 },
    component: lazy(() => import('../apps/trash/Trash')),
  },
]

export const getApp = (id) => apps.find((app) => app.id === id)
