// Can the web app be installed from a link in a subfolder, and does it then open offline? Run after a build.
import { createRequire } from 'node:module'
import { mkdtempSync, cpSync } from 'node:fs'
import { tmpdir } from 'node:os'
import assert from 'node:assert/strict'
import { preview } from 'vite'
const { chromium, devices } = createRequire(import.meta.url)('playwright')
const root = mkdtempSync(tmpdir() + '/mynah-'); cpSync('dist', root + '/app', { recursive: true })
const srv = await preview({ configFile: false, root, build: { outDir: '.' }, appType: 'mpa', preview: { port: 0 }, logLevel: 'error' })
const url = `http://localhost:${srv.httpServer.address().port}/app/`, b = await chromium.launch()
const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(), bad = []
p.on('response', r => r.status() > 399 && bad.push(r.url())); p.on('pageerror', e => bad.push(e.message))
await p.goto(url); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(500)
const cdp = await c.newCDPSession(p), m = await cdp.send('Page.getAppManifest'), e = await cdp.send('Page.getInstallabilityErrors')
assert.deepEqual(m.errors, []); console.log('install errors:', JSON.stringify(e.installabilityErrors))
assert.deepEqual(e.installabilityErrors.filter(x => x.errorId !== 'in-incognito'), []) // test windows are always private ones
await p.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => { window.asked = true }; dispatchEvent(e) })
if (process.env.SHOTS) await p.locator('.install').scrollIntoViewIfNeeded().then(() => p.screenshot({ path: process.env.SHOTS + '/install.png' }))
await p.click('.install button'); assert.ok(await p.evaluate(() => window.asked)); assert.equal(await p.locator('.install').count(), 0)
await c.setOffline(true); await p.reload(); await p.waitForSelector('.welcome'); assert.deepEqual(bad, [])
const i = await (await b.newContext({ ...devices['iPhone 13'], defaultBrowserType: undefined })).newPage(); await i.goto(url); await i.waitForSelector('.install')
if (process.env.SHOTS) { await i.locator('.install').scrollIntoViewIfNeeded(); await i.screenshot({ path: process.env.SHOTS + '/install-ios.png' }) }
console.log('installs from a link, opens offline'); process.exit(0)
