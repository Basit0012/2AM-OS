import { getApp, windowApps } from '../../config/apps'
import { profile } from '../../config/profile'
import { useWindows } from '../../context/windowsContext'
import { useViewport } from '../../hooks/useViewport'

const visit = (url) => window.open(url, '_blank', 'noopener')
const divider = { divider: true }

/** The menu bar's contents. An item without an `action` is disabled. */
export function useMenus({ onRestart }) {
  const { windows, activeId, open, minimize, toggleZoom, close, closeAll } = useWindows()
  const { isMobile } = useViewport()

  const forActive = (action) => (activeId ? () => action(activeId) : undefined)
  const activeLabel = activeId ? ` ${getApp(activeId).label}` : ' Window'
  const restart = () => {
    closeAll()
    onRestart()
  }

  return {
    apple: [
      { label: `About ${profile.name}`, action: () => open('profile') },
      divider,
      { label: 'Restart…', action: restart },
    ],
    name: [
      { label: 'View Resume', action: () => open('resume') },
      { label: 'Send Email', action: () => window.location.assign(`mailto:${profile.email}`) },
      divider,
      { label: 'Portfolio Website', action: () => visit(profile.links.website) },
      { label: 'GitHub Profile', action: () => visit(profile.links.github) },
      { label: 'LinkedIn Profile', action: () => visit(profile.links.linkedin) },
      { label: 'X', action: () => visit(profile.links.x) },
      { label: 'YouTube', action: () => visit(profile.links.youtube) },
    ],
    file: [
      ...windowApps.map((app) => ({ label: `Open ${app.label}`, action: () => open(app.id) })),
      divider,
      { label: `Close${activeLabel}`, action: forActive(close) },
      { label: 'Close All', action: windows.length ? closeAll : undefined },
    ],
    window: [
      { label: 'Minimise', action: forActive(minimize) },
      { label: 'Zoom', action: isMobile ? undefined : forActive(toggleZoom) },
      divider,
      ...(windows.length
        ? windowApps
            .filter((app) => windows.some((win) => win.id === app.id))
            .map((app) => ({ label: app.label, checked: app.id === activeId, action: () => open(app.id) }))
        : [{ label: 'No open windows' }]),
    ],
    terminal: [
      { label: 'Open Terminal', action: () => open('terminal') },
      { label: 'Close Terminal', action: windows.some((win) => win.id === 'terminal') ? () => close('terminal') : undefined },
    ],
  }
}
