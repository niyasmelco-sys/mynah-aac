// Walks every screen in Tamil: no English left over, no word cut off. node test/ta.mjs [phone|tablet]
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { preview } from 'vite'
const { chromium } = createRequire(import.meta.url)('playwright')
const out = process.env.SHOTS || 'test/shots'; mkdirSync(out, { recursive: true })
const srv = await preview({ preview: { port: 0 }, logLevel: 'error' }), b = await chromium.launch(), sizes = { phone: [390, 844], tablet: [1024, 768] }, bad = new Set()
for (const name of process.argv[2] ? [process.argv[2]] : Object.keys(sizes)) {
  const p = await b.newPage({ viewport: { width: sizes[name][0], height: sizes[name][1] } }); p.setDefaultTimeout(6000)
  await p.addInitScript(() => { window.said = []; speechSynthesis.speak = u => { said.push(u.lang + ':' + u.text); setTimeout(() => u.onend?.(), 60) } })
  p.on('pageerror', e => bad.add('error ' + e.message))
  const tap = s => p.locator(s).first().click()
  const look = async (n, shot) => {
    for (const x of await p.evaluate(() => {
      const r = [], ok = /Accessibility|GoatCounter|cookies|Share|Home Screen|Mynah|Fluent|Emoji|Microsoft|MIT|Lexend|Noto|Sans|Tamil|SIL|Open|Font|Licence|Corporation|licence|iPhone|iPad|Guided|Access|Android|App|pinning|CSV|JPEG|PNG|English|Settings|Accessibility|Voices|Enhanced|Premium|Text-to-speech|Spoken|Content/g
      const w = document.createTreeWalker(document.body, 4); while (w.nextNode()) { const e = w.currentNode.parentElement; if (!e.closest('script,style,[lang=en],optgroup') && /[A-Za-z]{2}/.test(w.currentNode.data.replace(ok, ''))) r.push('English: ' + w.currentNode.data) }
      for (const e of document.querySelectorAll('[aria-label],[placeholder]')) for (const a of ['aria-label', 'placeholder']) { const v = e.getAttribute(a); if (v && /[A-Za-z]{2}/.test(v.replace(ok, '')) && !e.closest('.avatars')) r.push(`English ${a}: ${v}`) }
      for (const e of document.querySelectorAll('.tile')) { const s = e.querySelector('span:last-child'), t = e.getBoundingClientRect(), q = document.createRange(); q.selectNodeContents(s); const c = q.getBoundingClientRect(); if (c.width > t.width - 2 || c.bottom > t.bottom || c.top < t.top) r.push('cut off: ' + s.textContent) }
      for (const e of document.querySelectorAll('.tile span:last-child')) { for (const word of (e.firstChild?.data || '').split(' ')) { const q = document.createRange(), i = e.firstChild.data.indexOf(word); q.setStart(e.firstChild, i); q.setEnd(e.firstChild, i + word.length); if (q.getClientRects().length > 1) r.push('broken in the middle: ' + word) } }
      for (const e of document.querySelectorAll('.tabbar button,.keys button,.rail button,.tool,.say')) { const q = document.createRange(); q.selectNodeContents(e); if (q.getBoundingClientRect().width > e.getBoundingClientRect().width) r.push('spills: ' + e.textContent) }
      for (const e of document.querySelectorAll('main,.sheet')) if (e.scrollWidth > e.clientWidth + 1) r.push('wide: ' + e.className)
      return r
    })) bad.add(`${name} ${n} ${x}`)
    if (shot) await p.screenshot({ path: `${out}/ta-${name}-${n}.png` })
  }
  await p.goto(`http://localhost:${srv.httpServer.address().port}/`); await tap('.langs [lang=ta]'); await look('welcome', 1); await p.locator('.start').nth(2).click()
  await p.waitForSelector('.warn.soft'); await look('novoice', 1); await tap('.warn.soft button')
  for (const w of ['i', 'want']) await tap(`[data-word=${w}]`); await tap('[data-folder=food]'); await tap('[data-word=dosa]'); await tap('.say'); await p.waitForTimeout(150)
  assert.equal((await p.evaluate(() => said)).at(-1), 'ta-IN:எனக்கு தோசை வேண்டும்')
  for (const f of await p.locator('.rail button').evaluateAll(l => l.map(x => x.dataset.folder))) { await tap(`[data-folder=${f}]`); await look(f, ['core', 'family', 'food', 'abc', 'quick'].includes(f)) }
  await tap('[data-folder=abc]'); for (const k of ['ம', 'ம' + 'ீ', 'ன']) await p.locator('.keys button', { hasText: k }).first().click(); assert.equal(await p.inputValue('#spell'), 'மீன'); await tap('.typed .go')
  await tap('[data-tab=learn]'); await look('learn', 1); await tap('[data-game=meet]'); await look('topics'); await tap('[data-topic=family]'); await look('meet', 1)
  await p.locator('header .btn').click(); await p.locator('header .btn').click(); await tap('[data-game=find]'); await tap('[data-topic=food]'); await look('find', 1); await p.locator('header .btn').click(); await p.locator('header .btn').click()
  for (let i = 0; i < 6; i++) { await tap('[data-game=build]'); await look('build', !i); await p.locator('header .btn').click() }
  await tap('[data-game=sounds]'); for (let i = 0; i < 18; i++) { await p.locator('.letters button').nth(i).click(); await look('sound' + i, i === 17) }
  await tap('[data-tab=plan]'); await look('plan', 1); await tap('[data-tab=grown]'); await look('gate')
  const [, x, y] = (await p.locator('.gate-q').innerText()).match(/(\d+) × (\d+)/); for (const d of String(x * y)) await p.locator('.pad button', { hasText: d }).click()
  await p.locator('#both').click()
  for (const t of ['Settings', 'Words', 'Goals', 'Progress', 'Children', 'Guide']) { await tap(`[data-page=${t}]`); await look(t, t === 'Settings'); if (t === 'Goals') { await p.fill('#goal', 'இலக்கு'); await tap('form .go'); await tap('.goals .go'); await look('goal') } if (t === 'Words') { await tap('.panel .go'); await look('edit'); await p.keyboard.press('Escape') } }
  await tap('[data-tab=talk]'); for (const f of ['core', 'routine', 'family', 'food']) { await tap(`[data-folder=${f}]`); await look('both-' + f, f === 'core') }
  await p.close()
}
await b.close(); console.log([...bad].slice(0, 60).join('\n') || 'Tamil: all good'); process.exit(bad.size ? 1 : 0)
