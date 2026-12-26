// Drives the built app in a real browser: npm run build && npm run test:ui
// Name sizes to run only those, e.g. node test/ui.mjs phone tablet
import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { preview } from 'vite'
const { chromium } = createRequire(import.meta.url)('playwright')
const out = process.env.SHOTS || 'test/shots'; mkdirSync(out, { recursive: true })
const srv = await preview({ preview: { port: 0 }, logLevel: 'error' }), url = `http://localhost:${srv.httpServer.address().port}/`
const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] })
const sizes = { phone: [390, 844], small: [360, 640], tablet: [1024, 768], portrait: [810, 1080], land: [844, 390], web: [1440, 900] }
const errors = [], only = process.argv.slice(2)
for (const [name, [width, height]] of Object.entries(sizes)) {
  if (only.length && !only.includes(name)) continue
  const ctx = await b.newContext({ viewport: { width, height }, hasTouch: true, permissions: ['microphone'] }), p = await ctx.newPage(); p.setDefaultTimeout(6000)
  // record what would be spoken: the test browser has no voices
  await p.addInitScript(() => { window.said = []; speechSynthesis.speak = u => { said.push(u.text); setTimeout(() => u.onend?.(), 60) } })
  p.on('pageerror', e => errors.push(name + ': ' + e.message)); p.on('console', m => m.type() === 'error' && errors.push(name + ': ' + m.text()))
  const shot = n => p.screenshot({ path: `${out}/${name}-${n}.png` })
  const fits = async n => { const o = await p.evaluate(() => [...document.querySelectorAll('main,body,.sheet')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.className || e.tagName)); assert.deepEqual(o, [], `${name} ${n} overflows sideways`)
    const small = await p.evaluate(() => [...document.querySelectorAll('button')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.width < 43 || r.height < 43) }).map(e => e.textContent)); if (small.length) console.log(name, n, 'small targets', small.slice(0, 5)) }
  const tap = s => p.locator(s).first().click()
  const gate = async () => { const q = await p.locator('.gate-q').innerText(), [, x, y] = q.match(/(\d+) × (\d+)/); for (const d of String(x * y)) await p.locator('.pad button', { hasText: d }).click() }
  await p.goto(url); await p.waitForSelector('.start'); await fits('welcome'); await shot('0-welcome'); await p.locator('.start').nth(2).click()
  // Talk
  await tap('[data-word=i]'); await tap('[data-word=want]'); await tap('[data-folder=food]'); await tap('[data-word=apple]')
  await tap('.say'); await p.waitForTimeout(150); assert.equal((await p.evaluate(() => said)).at(-1), 'I want apple')
  // Slow mode says one word at a time and lights up each picture
  await tap('.slow'); await p.waitForTimeout(150); await p.evaluate(() => { said.length = 0 }); await tap('.say'); await p.waitForSelector('.chip.now'); await shot('slow'); await p.waitForTimeout(1300)
  assert.deepEqual(await p.evaluate(() => said), ['I', 'want', 'apple']); assert.equal(await p.locator('.chip.now').count(), 0); await tap('.slow')
  await tap('[data-folder=core]'); await p.waitForTimeout(100); await fits('talk'); await shot('1-talk')
  await tap('[data-folder=quick]'); await shot('2-quick'); await tap('[data-folder=abc]'); await p.locator('.keys button').nth(2).click(); await p.fill('#spell', 'cat'); await p.keyboard.press('Enter'); assert.equal(await p.locator('.chip').count(), 4); await fits('spell'); await shot('3-spell')
  await p.locator('.tool').nth(1).click(); assert.equal(await p.locator('.chip').count(), 0); await p.getByText('Undo').click(); assert.equal(await p.locator('.chip').count(), 4)
  // Learn
  await tap('[data-tab=learn]'); await fits('learn'); await shot('4-learn')
  await tap('[data-game=meet]'); await fits('topics'); await tap('[data-topic=animals]'); await p.waitForTimeout(500); await fits('meet'); await shot('5-meet')
  await p.getByText('My turn').click(); await p.waitForTimeout(500); await p.getByText('Stop', { exact: true }).click(); await p.getByText('Hear me').waitFor()
  await p.locator('header .btn').click(); await p.locator('header .btn').click()
  for (const game of ['find', 'match']) {
    await tap(`[data-game=${game}]`); await tap('[data-topic=food]')
    for (let i = 0; i < 5; i++) {
      await p.waitForSelector('.choices .tile'); await p.waitForTimeout(320)
      const want = game === 'find' ? await p.locator('.ask b').innerText() : null
      const tiles = p.locator('.choices .tile'), names = await tiles.allInnerTexts()
      if (game === 'find') {
        const at = names.findIndex(n => n.trim() === want)
        if (!i) { await tiles.nth(1 - at).click(); assert.ok(await p.locator('.tile.glow').count(), 'the answer glows after a miss'); await shot('6-find') }
        await tiles.nth(at).click()
      } else { const pic = await p.locator('.ask .pic').innerHTML(); for (let j = 0; j < names.length; j++) if (await tiles.nth(j).locator('.pic').innerHTML() === pic) { await tiles.nth(j).click(); break } }
      await p.waitForSelector('.find .scene'); if (name !== 'phone' && name !== 'tablet') break
      await p.waitForSelector('.find .scene', { state: 'detached' })
    }
    if (name === 'phone' || name === 'tablet') { await p.waitForSelector('.done'); await p.waitForTimeout(500); await shot('7-done') }
    await p.locator('header .btn').click(); if (await p.locator('.topics').count()) await p.locator('header .btn').click()
  }
  await tap('[data-game=build]'); await fits('build'); await shot('8-build')
  for (const w of await p.locator('.slot b').allInnerTexts()) { await p.locator('.choices .tile:enabled').filter({ has: p.getByText(w, { exact: true }) }).first().click(); await p.waitForTimeout(320) }
  await p.waitForSelector('.build .scene'); await p.locator('header .btn').click()
  await tap('[data-game=sounds]'); await p.waitForTimeout(700); await fits('sounds'); await shot('9-sounds'); await p.locator('.letters button', { hasText: 'th' }).click(); await p.waitForTimeout(900); await p.locator('.mouth').screenshot({ path: `${out}/${name}-mouth-th.png` })
  // Plan
  await tap('[data-tab=plan]'); await fits('plan'); await p.locator('.tick').first().click(); await p.getByText('Start', { exact: true }).click(); await p.waitForTimeout(300); await shot('A-plan')
  await tap('[data-tab=talk]'); await tap('[data-tab=plan]'); assert.ok(await p.getByText('Pause', { exact: true }).count(), 'timer survives leaving the screen')
  // Grown-ups
  await tap('[data-tab=grown]'); await shot('B-gate'); await gate(); await p.waitForSelector('.tabs')
  for (const t of ['Settings', 'Words', 'Goals', 'Progress', 'Children', 'Guide']) { await p.locator('.tabs button', { hasText: t }).click(); await fits(t); await shot('C-' + t) }
  await p.locator('.tabs button', { hasText: 'Words' }).click(); await p.getByText('Add a word').click(); await p.fill('#w-label', 'Nana'); await p.locator('.sheet input[type=file]').last().setInputFiles('public/icon-192.png'); await p.waitForSelector('.edit .photo img'); await fits('edit'); await shot('D-edit')
  await p.locator('.edit .mic').click(); await p.waitForTimeout(400); await p.locator('.edit .mic').click(); await p.waitForSelector('text=Record again'); await p.getByText('Save', { exact: true }).click()
  await p.locator('.tabs button', { hasText: 'Goals' }).click(); await p.fill('#goal', 'Asks for more'); await p.getByText('Add goal').click(); await p.getByText('On their own', { exact: true }).click(); await p.getByText('Not yet').click(); await p.getByText('1 of 2 on their own (50%)').first().waitFor()
  await p.locator('.tabs button', { hasText: 'Children' }).click(); const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Save a backup' }).click()]); const file = `${out}/${name}-backup.json`; await dl.saveAs(file)
  await p.getByText('Erase all data', { exact: true }).last().click(); await p.getByText('Delete', { exact: true }).click(); await p.waitForSelector('.start')
  await p.locator('.start').first().click(); await tap('[data-tab=grown]'); await gate(); await p.locator('.tabs button', { hasText: 'Children' }).click(); await p.locator('.panel input[type=file]').setInputFiles(file); await p.getByText('Replace', { exact: true }).click(); await p.getByText('Everything from the backup is back').waitFor()
  await p.waitForTimeout(400); await p.reload(); await p.waitForSelector('.grid'); await tap('[data-folder=mine]'); await p.waitForSelector('.grid .photo img'); await tap('.grid .tile'); await p.waitForTimeout(100)
  // look and hold settings
  await tap('[data-tab=grown]'); await gate(); await p.getByText('High contrast').click(); await p.getByRole('button', { name: '0.6 s' }).click(); await tap('[data-tab=talk]'); await tap('[data-folder=core]'); const n = await p.locator('.chip').count()
  await tap('[data-word=go]'); assert.equal(await p.locator('.chip').count(), n, 'a short tap is ignored when hold is on')
  await p.locator('[data-word=go]').click({ delay: 750 }); assert.equal(await p.locator('.chip').count(), n + 1); await shot('E-contrast')
  if (name === 'web') { await p.waitForFunction(() => navigator.serviceWorker.controller); await ctx.setOffline(true); await p.reload(); await p.waitForSelector('.grid'); console.log('works offline') }
  console.log(name, 'ok'); await ctx.close()
}
await b.close(); await srv.close(); assert.deepEqual(errors, []); console.log('all good')
process.exit(0)
