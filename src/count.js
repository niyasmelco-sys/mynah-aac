import { Capacitor } from '@capacitor/core'

// Anonymous count of opens and installs for the public web address only, never in the store apps.
// CODE is the site code of a GoatCounter account (CODE.goatcounter.com). Empty means nothing is counted.
export const CODE = import.meta.env.VITE_COUNT_CODE ?? ''
const HOST = import.meta.env.VITE_COUNT_HOST ?? 'niyasmelco-sys.github.io'
export const counting = !!CODE && !Capacitor.isNativePlatform() && location.hostname === HOST

// These notes stay in this browser and are never sent.
const get = k => { try { return localStorage.getItem('mynah-' + k) } catch { return null } }
const put = (k, v) => { try { localStorage.setItem('mynah-' + k, v) } catch {} }
export const countOn = () => get('count') !== 'off'
export const setCount = on => put('count', on ? 'on' : 'off')
const allowed = () => counting && countOn() && navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl

// Only these fixed names are ever sent: nothing a child or grown-up does or enters.
const send = (name, done) => {
  if (!allowed()) return
  const i = new Image()
  i.referrerPolicy = 'no-referrer'; i.onload = done
  i.src = `https://${CODE}.goatcounter.com/count?${new URLSearchParams({ p: name, e: 'true', rnd: Math.random().toString(36).slice(2, 8) })}`
}
const installed = () => get('installed') || send('app-installed', () => put('installed', '1'))

export function startCounting(lang) {
  if (!counting) return
  addEventListener('appinstalled', installed)
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) installed() // iPhones only tell us this way
  const today = new Date().toDateString()
  if (get('day') !== today) send('app-opened-' + (lang === 'ta' ? 'tamil' : 'english'), () => put('day', today))
}
