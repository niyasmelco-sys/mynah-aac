// Checks exactly what the anonymous counter sends. Builds with a made-up code; every request is caught here, none leaves.
import { createRequire } from 'node:module'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import assert from 'node:assert/strict'
import { build, preview } from 'vite'
const { chromium } = createRequire(import.meta.url)('playwright')
const make = async (code) => {
  process.env.VITE_COUNT_CODE = code; process.env.VITE_COUNT_HOST = 'localhost'
  const outDir = mkdtempSync(tmpdir() + '/mynah-count-'); await build({ logLevel: 'error', build: { outDir } })
  const s = await preview({ build: { outDir }, preview: { port: 0 }, logLevel: 'error' }); return `http://localhost:${s.httpServer.address().port}/`
}
const b = await chromium.launch(), gif = Buffer.from('R0lGODlhAQABAAAAACwAAAAAAQABAAA=', 'base64')
const visit = async (url, { init, ready = true } = {}) => {
  const c = await b.newContext(), hits = [], state = { up: true }
  await c.route(u => u.hostname !== 'localhost', r => { hits.push({ url: r.request().url(), ref: r.request().headers().referer }); return state.up ? r.fulfill({ contentType: 'image/gif', body: gif }) : r.abort() })
  if (init) await c.addInitScript(init)
  const p = await c.newPage(); await p.goto(url); await p.waitForSelector('.welcome'); assert.equal(hits.length, 0)
  const start = async () => { await p.click('[lang=ta]'); await p.locator('.start').first().click(); await p.waitForTimeout(700) }
  if (ready) await start()
  return { p, hits, state, start, names: () => hits.map(h => new URL(h.url).searchParams.get('p')) }
}
const url = await make('test-code'), off = await make('')
let v = await visit(url)
assert.deepEqual(v.names(), ['app-opened-tamil']); assert.equal(v.hits[0].ref, undefined)
const u = new URL(v.hits[0].url); assert.equal(u.host, 'test-code.goatcounter.com'); assert.deepEqual([...u.searchParams.keys()], ['p', 'e', 'rnd'])
await v.p.click('[data-word=want]'); await v.p.reload(); await v.p.waitForTimeout(700); assert.equal(v.hits.length, 1) // once a day, and never the words
await v.p.evaluate(() => { dispatchEvent(new Event('appinstalled')) }); await v.p.waitForTimeout(300); await v.p.evaluate(() => dispatchEvent(new Event('appinstalled'))); await v.p.waitForTimeout(200)
assert.deepEqual(v.names(), ['app-opened-tamil', 'app-installed'])
v = await visit(url, { ready: false }); v.state.up = false; await v.start(); v.state.up = true; await v.p.reload(); await v.p.waitForTimeout(700); assert.equal(v.hits.length, 2) // tried again after no internet
v = await visit(url, { init: () => localStorage.setItem('mynah-count', 'off') }); assert.equal(v.hits.length, 0)
v = await visit(url, { init: () => Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }) }); assert.equal(v.hits.length, 0)
v = await visit(off); assert.equal(v.hits.length, 0)
console.log('counter sends only opens and installs, and nothing when off'); process.exit(0)
