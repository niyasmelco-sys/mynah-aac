// Draws the app icon, splash and store feature graphic from the Mynah bird in src/ui.jsx.
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const src = readFileSync(new URL('../src/ui.jsx', import.meta.url), 'utf8')
const bird = src.slice(src.indexOf('<path d="M22 66q'), src.indexOf('</svg>', src.indexOf('<path d="M22 66q')))
  .replace(/strokeWidth/g, 'stroke-width').replace(/strokeLinecap/g, 'stroke-linecap').replace(/className/g, 'class')
const svg = `<svg viewBox="4 14 94 86" style="width:var(--w)">${bird}</svg>`
mkdirSync('assets', { recursive: true }); mkdirSync('store', { recursive: true })
const b = await chromium.launch(), p = await b.newPage()
const shot = async (path, w, h, size, bg = '#ffd452', extra = '') => {
  await p.setViewportSize({ width: w, height: h })
  await p.setContent(`<style>body{margin:0;height:100vh;display:flex;align-items:center;justify-content:center;gap:5%;background:${bg};--w:${size}px;font:700 104px Lexend,system-ui;color:#2a1620}small{display:block;font-size:38px;font-weight:500;line-height:1.2}</style>${svg}${extra}`)
  await p.screenshot({ path, omitBackground: bg === 'transparent' })
}
await shot('public/icon-192.png', 192, 192, 158); await shot('public/icon-512.png', 512, 512, 420); await shot('public/icon-maskable.png', 512, 512, 320)
await shot('public/apple-touch-icon.png', 180, 180, 146)
await shot('assets/icon-only.png', 1024, 1024, 820); await shot('assets/icon-foreground.png', 1024, 1024, 560, 'transparent'); await shot('assets/icon-background.png', 1024, 1024, 0)
await shot('assets/splash.png', 2732, 2732, 760); await shot('assets/splash-dark.png', 2732, 2732, 760)
await shot('store/play-icon-512.png', 512, 512, 420); await shot('store/feature-graphic-1024x500.png', 1024, 500, 380, '#ffd452', '<div>Mynah<small>Tap pictures to talk</small></div>')
await b.close()
