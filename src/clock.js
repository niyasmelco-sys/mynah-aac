import { useSyncExternalStore } from 'react'
import { tr } from './lang.js'
import { chime, speak } from './sound.js'
// The timer lives outside the Plan screen so it keeps going while a child talks or plays.
let c = { min: 5, end: 0, left: 300 }, subs = new Set(), t
const set = n => { c = { ...c, ...n }; subs.forEach(f => f()) }
const tick = () => {
  const left = Math.max(0, (c.end - Date.now()) / 1000)
  if (left) return set({ left })
  clearInterval(t); set({ left: 0, end: 0 }); chime('time'); setTimeout(() => speak(tr('Time is finished')), 1700)
}
export const clock = {
  choose(min) { clearInterval(t); set({ min, end: 0, left: min * 60 }) },
  toggle() { clearInterval(t); if (c.end) return set({ end: 0 }); set({ end: Date.now() + (c.left || c.min * 60) * 1000 }); t = setInterval(tick, 250); tick() },
}
export const useClock = () => useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => c)
