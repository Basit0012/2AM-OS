/** How far the bar on the startup screen in index.html has filled, from 0 to 1. Read before React replaces that screen. */
export function firstScreenFilled() {
  const bar = document.querySelector('.first i')
  return bar ? new DOMMatrix(getComputedStyle(bar).transform).a : 0
}
