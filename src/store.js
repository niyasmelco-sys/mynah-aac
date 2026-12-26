import { useSyncExternalStore, useEffect, useState } from 'react'
import { migrate, newState, dayKey } from './logic.js'

// Everything stays on this device, in IndexedDB. Nothing is ever sent anywhere.
let dbp
const db = () => (dbp ||= new Promise((ok, no) => {
  const r = indexedDB.open('mynah', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('kv')
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error)
}))
const tx = async (mode, fn) => {
  const t = (await db()).transaction('kv', mode), q = fn(t.objectStore('kv'))
  return new Promise((ok, no) => { t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error) })
}

let state = newState(), subs = new Set(), timer, broken = false
const memory = new Map()
const emit = () => subs.forEach(f => f())
const save = async () => {
  clearTimeout(timer); timer = 0
  try { await tx('readwrite', s => s.put(state, 'state')); if (broken) { broken = false; emit() } }
  catch { if (!broken) { broken = true; emit() } }
}
export const flush = () => timer && save()
export async function load() {
  try { state = migrate(await tx('readonly', s => s.get('state'))); navigator.storage?.persist?.().catch(() => {}) }
  catch { broken = true }
  addEventListener('pagehide', flush)
  document.addEventListener('visibilitychange', () => document.hidden && flush())
}
export const getState = () => state
export const getKid = () => state.kids.find(k => k.id === state.active)
export function update(fn) { const n = structuredClone(state); fn(n); state = n; clearTimeout(timer); timer = setTimeout(save, 300); emit() }
export const updateKid = fn => update(s => fn(s.kids.find(k => k.id === s.active)))
export function replaceState(s) { state = s; emit(); return save() }
const sub = f => (subs.add(f), () => subs.delete(f))
export const useStore = () => useSyncExternalStore(sub, getState)
export const useKid = () => { const s = useStore(); return s.kids.find(k => k.id === s.active) }
export const useBroken = () => useSyncExternalStore(sub, () => broken)

export const countWord = id => updateKid(k => { k.stats.words[id] = (k.stats.words[id] || 0) + 1; const d = dayKey(); k.stats.days[d] = (k.stats.days[d] || 0) + 1 })
export const countAct = (act, own) => updateKid(k => {
  const d = ((k.stats.acts[act] ||= {})[dayKey()] ||= { own: 0, help: 0 }); d[own ? 'own' : 'help']++
})

// Photos and voice recordings are stored one by one, beside the main record.
export async function putMedia(id, data) { memory.set(id, data); try { await tx('readwrite', s => s.put(data, 'm:' + id)) } catch { broken = true; emit() } }
export async function getMedia(id) {
  if (memory.has(id)) return memory.get(id)
  try { const v = await tx('readonly', s => s.get('m:' + id)); if (v) memory.set(id, v); return v } catch { return undefined }
}
export async function delMedia(id) { memory.delete(id); try { await tx('readwrite', s => s.delete('m:' + id)) } catch { /* nothing stored */ } }
export function useMedia(id) {
  const [v, set] = useState(id ? memory.get(id) : undefined)
  useEffect(() => { let on = true; set(id ? memory.get(id) : undefined); if (id) getMedia(id).then(x => on && set(x)); return () => { on = false } }, [id])
  return v
}
export const kidMedia = k => [...k.custom.flatMap(w => [w.img, w.aud]), ...Object.values(k.voices)].filter(Boolean)
export async function makeBackup() {
  const media = {}
  for (const k of state.kids) for (const id of kidMedia(k)) { const v = await getMedia(id); if (v) media[id] = v }
  return JSON.stringify({ app: 'mynah', saved: dayKey(), state, media })
}
