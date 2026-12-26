// Draws the tab icon in once, as the site opens: the C sweeps round, then its dot pops in.
// Browsers show an animated SVG as a still picture, so each frame is drawn on a small canvas and handed
// to the tab. The shapes are the ones in public/favicon.svg, which takes over again at the end.
const SIZE = 64
const FRAME = 60
const SWEEP = 900
const POP = 420

const tile = new Path2D('M22 0H42C57.5 0 64 6.5 64 22V42C64 57.5 57.5 64 42 64H22C6.5 64 0 57.5 0 42V22C0 6.5 6.5 0 22 0Z')

const clamp = (value) => Math.min(1, Math.max(0, value))
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const easeOutBack = (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2

const draw = (ctx, elapsed) => {
  const sweep = easeInOut(clamp(elapsed / SWEEP))
  const pop = easeOutBack(clamp((elapsed - SWEEP) / POP))

  ctx.clearRect(0, 0, SIZE, SIZE)
  ctx.fillStyle = '#17171a'
  ctx.fill(tile)

  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 8
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(32, 32, 17, -Math.PI / 4, -Math.PI / 4 - sweep * Math.PI * 1.5, true)
  ctx.stroke()

  ctx.fillStyle = '#0a84ff'
  ctx.beginPath()
  ctx.arc(47, 32, Math.max(0, 5 * pop), 0, Math.PI * 2)
  ctx.fill()
}

export function startLiveIcon() {
  const link = document.querySelector('link[rel="icon"]')
  const ctx = document.createElement('canvas').getContext('2d')
  if (!link || !ctx || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx.canvas.width = SIZE
  ctx.canvas.height = SIZE

  const still = { href: link.href, type: link.type }
  let elapsed = 0 // counted in frames, so a busy start slows the drawing instead of skipping it
  const timer = setInterval(() => {
    elapsed += FRAME
    if (elapsed > SWEEP + POP) {
      clearInterval(timer)
      Object.assign(link, still)
      return
    }
    draw(ctx, elapsed)
    link.type = 'image/png'
    link.href = ctx.canvas.toDataURL('image/png')
  }, FRAME)
}
