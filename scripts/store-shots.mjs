// Store screenshots at the sizes Google Play and the App Store accept. Run after "npm run build".
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import { preview } from 'vite'
const { chromium } = createRequire(import.meta.url)('playwright')
mkdirSync('store/screenshots', { recursive: true })
const srv = await preview({ preview: { port: 0 }, logLevel: 'error' }), b = await chromium.launch()
// name, css size, scale
for (const [n, width, height, k] of [['android-phone', 360, 640, 3], ['iphone-6.9', 440, 956, 3], ['ipad-13', 1376, 1032, 2], ['android-tablet', 1280, 800, 2]]) {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: k }), tap = s => p.locator(s).first().click()
  const shot = i => p.screenshot({ path: `store/screenshots/${n}-${i}.png` })
  await p.goto(`http://localhost:${srv.httpServer.address().port}/`); await p.locator('.start').nth(2).click()
  for (const w of ['i', 'want', 'play']) await tap(`[data-word=${w}]`)
  await p.waitForTimeout(400); await shot(1)
  await tap('[data-folder=feelings]'); await p.waitForTimeout(300); await shot(2)
  await tap('[data-tab=learn]'); await shot(3); await tap('[data-game=meet]'); await tap('[data-topic=animals]'); await p.waitForTimeout(2000); await shot(4)
  await p.locator('header .btn').click(); await p.locator('header .btn').click(); await tap('[data-game=sounds]'); await p.waitForTimeout(900); await shot(5)
  await tap('[data-tab=plan]'); await p.waitForTimeout(300); await shot(6); await p.close()
}
await b.close(); await srv.close(); process.exit(0)
