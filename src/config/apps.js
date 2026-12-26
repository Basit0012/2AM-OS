import { lazy } from 'react'
import {
  CalendarIcon,
  LinkedInIcon,
  MailIcon,
  ProfileIcon,
  ProjectsIcon,
  ResumeIcon,
  SpotifyIcon,
  TerminalIcon,
} from '../components/icons/AppIcons'
import { profile } from './profile'

// The dock, menus, terminal and window manager all read this list.
// An entry has either a `component` (opens a window) or an `href` (leaves the site).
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
  { id: 'calendar', label: 'Calendar', icon: CalendarIcon, href: profile.links.calendar },
  { id: 'mail', label: 'Mail', icon: MailIcon, href: `mailto:${profile.email}` },
  { id: 'linkedin', label: 'LinkedIn', icon: LinkedInIcon, href: profile.links.linkedin },
]

export const windowApps = apps.filter((app) => app.component)
export const linkApps = apps.filter((app) => app.href)
export const getApp = (id) => apps.find((app) => app.id === id)
