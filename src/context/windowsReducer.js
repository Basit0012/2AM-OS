// State is a list of windows in stacking order: the last one is on top.
// { id, minimized, zoomed, slot }   `slot` picks the cascade position.

const raise = (windows, id, changes) => {
  const target = windows.find((win) => win.id === id)
  if (!target) return windows
  return [...windows.filter((win) => win.id !== id), { ...target, ...changes }]
}

const patch = (windows, id, update) =>
  windows.map((win) => (win.id === id ? { ...win, ...update(win) } : win))

const freeSlot = (windows) => {
  const taken = new Set(windows.map((win) => win.slot))
  let slot = 0
  while (taken.has(slot)) slot += 1
  return slot
}

export function windowsReducer(windows, action) {
  const { type, id } = action
  switch (type) {
    case 'open':
      return windows.some((win) => win.id === id)
        ? raise(windows, id, { minimized: false })
        : [...windows, { id, minimized: false, zoomed: false, slot: freeSlot(windows) }]
    case 'focus':
      // Same array back when nothing changes, so a click does not re-render every window.
      return windows.at(-1)?.id === id ? windows : raise(windows, id)
    case 'minimize':
      return patch(windows, id, () => ({ minimized: true }))
    case 'toggleZoom':
      return raise(windows, id, { zoomed: !windows.find((win) => win.id === id)?.zoomed })
    case 'close':
      return windows.filter((win) => win.id !== id)
    case 'closeAll':
      return []
    default:
      return windows
  }
}

export const getActiveId = (windows) => windows.findLast((win) => !win.minimized)?.id ?? null
