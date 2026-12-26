// One picture of the app on phones, in English and Tamil. Run after "npm run build".
import { createRequire } from 'node:module'
import { preview } from 'vite'
const { chromium } = createRequire(import.meta.url)('playwright')
const srv = await preview({ preview: { port: 0 }, logLevel: 'error' }), b = await chromium.launch(), im = []
for (const l of ['en', 'ta']) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }), tap = s => p.locator(s).first().click(), shot = async () => im.push((await p.screenshot()).toString('base64'))
  await p.goto(`http://localhost:${srv.httpServer.address().port}/`); await tap(`.langs [lang=${l}]`); await p.locator('.start').nth(2).click()
  if (l === 'ta') { await p.waitForSelector('.warn.soft'); await tap('.warn.soft button') } // the test browser has no Tamil voice
  for (const w of ['i', 'want', 'play']) await tap(`[data-word=${w}]`); await p.waitForTimeout(300); await shot()
  await tap(`[data-folder=${l === 'en' ? 'animals' : 'family'}]`); await p.waitForTimeout(300); await shot()
  await tap('[data-tab=learn]'); if (l === 'en') { await tap('[data-game=meet]'); await tap('[data-topic=animals]'); await p.waitForTimeout(1900) } await shot()
  await tap('[data-tab=plan]'); await p.waitForTimeout(300); await shot(); await p.close()
}
const p = await b.newPage({ viewport: { width: 1480, height: 1500 }, deviceScaleFactor: 1.5 })
await p.setContent(`<style>body{margin:0;background:#ffd452;display:grid;grid-template-columns:repeat(4,1fr);gap:36px;padding:36px;box-sizing:border-box;justify-items:center;align-items:center;height:100vh}img{height:680px;border-radius:38px;border:10px solid #2a1620;box-sizing:border-box}</style>${im.map(x => `<img src="data:image/png;base64,${x}">`).join('')}`)
await p.waitForTimeout(400); await p.screenshot({ path: 'store/mobile-screens.png' }); process.exit(0)
