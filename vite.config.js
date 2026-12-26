import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readdirSync } from 'node:fs'

// Writes a service worker that stores the whole app on first visit, so the web version works offline.
const offline = { name: 'offline', apply: 'build', generateBundle(_, bundle) {
  const files = ['./', ...Object.keys(bundle), ...readdirSync('public')].filter(f => f !== 'index.html' && f !== 'sw.js').map(f => f === './' ? f : './' + f)
  const id = createHash('sha256').update(JSON.stringify(Object.values(bundle).map(b => b.code || String(b.source)))).digest('hex').slice(0, 10)
  this.emitFile({ type: 'asset', fileName: 'sw.js', source: `const C='mynah-${id}',F=${JSON.stringify(files)}
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mynah-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
if(r.mode==='navigate'&&!r.url.includes('privacy'))return e.respondWith(fetch(r).catch(()=>caches.match('./',{ignoreVary:true})))
e.respondWith(caches.match(r,{ignoreVary:true}).then(x=>x||fetch(r)))})
` })
} }
export default defineConfig({ base: './', plugins: [react(), offline], build: { target: ['es2022', 'safari16', 'chrome111'], chunkSizeWarningLimit: 2500 } })
