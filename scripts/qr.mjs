// Printable QR card for a link: node scripts/qr.mjs https://your-link out/card.png
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import QR from 'qrcode'
import jsQR from 'jsqr'
import { PNG } from 'pngjs'
const { chromium } = createRequire(import.meta.url)('playwright'), [url, out] = process.argv.slice(2)
const code = await QR.toString(url, { type: 'svg', errorCorrectionLevel: 'M', margin: 4, color: { dark: '#2a1620' } })
const img = f => 'data:;base64,' + readFileSync(f).toString('base64'), f = 'node_modules/@fontsource-variable/'
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 600, height: 880 }, deviceScaleFactor: 2 })
await p.setContent(`<style>@font-face{font-family:L;src:url(${img(f + 'lexend/files/lexend-latin-wght-normal.woff2')});font-weight:100 900}@font-face{font-family:T;src:url(${img(f + 'noto-sans-tamil/files/noto-sans-tamil-tamil-wght-normal.woff2')});font-weight:100 900}
body{margin:0;height:880px;background:#ffd452;color:#2a1620;font-family:L,T;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}img{width:104px;border-radius:28px}h1{margin:0;font-size:40px}.free{background:#2a1620;color:#ffd452;border-radius:99px;padding:4px 32px;font-size:34px;font-weight:750}.for{font-size:19px}svg{width:390px;height:390px;border-radius:28px;display:block}p{margin:0;font-size:21px;font-weight:600;line-height:1.5}</style>
<img src="${img('public/icon-192.png')}"><h1>Mynah · மைனா</h1><p class="free">Free AAC app</p><p class="for">Talking pictures for non-verbal children<br>பேசாத குழந்தைகளுக்கான இலவச செயலி</p>${code}<p>Scan with your phone camera<br>கேமராவால் ஸ்கேன் செய்யுங்கள்</p>`)
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200)
const png = PNG.sync.read(await p.screenshot({ path: out }))
assert.equal(jsQR(new Uint8ClampedArray(png.data), png.width, png.height)?.data, url); console.log('scans as', url); process.exit(0)
