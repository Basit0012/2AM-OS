import { apps } from '../../config/apps'

const ICON = 56
const PHONE_ICON = 46
const SMALLEST = 40 // smaller than this is hard to tap
const PHONE_GAP = 8
const EDGES = 40 // the dock's padding, and the space beside it
const PADDING = 18
const BELOW = 8

/** How big the dock's icons are, and in how many columns. Phones too narrow for one row of icons get two. */
export function dockSize({ width, isMobile }) {
  if (!isMobile) return { icon: ICON }
  const fit = (columns) => Math.min(PHONE_ICON, Math.floor((width - EDGES - PHONE_GAP * (columns - 1)) / columns))
  const oneRow = fit(apps.length) >= SMALLEST
  const columns = oneRow ? apps.length : Math.ceil(apps.length / 2)
  const icon = fit(columns)
  const rows = oneRow ? 1 : 2
  return { icon, columns, space: icon * rows + PHONE_GAP * rows + PADDING + BELOW }
}
