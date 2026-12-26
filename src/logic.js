// Pure functions, kept apart from the interface so they can be tested.
import { FOLDERS, WORDS, LEVELS } from './vocab.js'
import { TA, TA_ICONS, TA_FOLDERS, inflectTa, arrangeTa } from './ta.js'

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

export const newKid = (name = '') => ({
  id: uid(), name, avatar: 'lion',
  custom: [], hidden: [], voices: {},
  set: {
    level: 2, cols: 0, tone: '', lang: 'en', both: false, voiceTa: '', voice: '', rate: 0.9, pitch: 1, slow: false, speakTap: true, goHome: false, clearAfter: false,
    hold: 0, repeat: 300, motion: 'full', chimes: true, choices: 2, look: 'light', labels: 'both',
  },
  stats: { words: {}, days: {}, acts: {} },
  goals: [],
  plan: { first: 'toilet', then: 'play', steps: ['wake-up', 'brush', 'get-dressed', 'breakfast', 'school', 'play', 'bath', 'bedtime'], done: [], day: '' },
})
export const newState = () => { const k = newKid(); return { v: 1, active: k.id, kids: [k], welcomed: false } }

// Fills anything missing, so data saved by an older version still opens.
export function migrate(s) {
  if (!s || !Array.isArray(s.kids) || !s.kids.length) return newState()
  const kids = s.kids.map(k => {
    const d = newKid()
    return {
      ...d, ...k, set: { ...d.set, ...k.set }, plan: { ...d.plan, ...k.plan },
      stats: { ...d.stats, ...k.stats }, custom: k.custom || [], hidden: k.hidden || [], goals: k.goals || [],
    }
  })
  return { ...newState(), ...s, kids, active: kids.some(k => k.id === s.active) ? s.active : kids[0].id }
}

// A built-in word in the child's language. Cached, so the same word is always the same object.
const made = {}
export function loc(w, lang) {
  if (!w || lang !== 'ta' || w.custom || !TA[w.id]) return w
  return made[w.id] ||= { ...w, label: TA[w.id].label, en: w.label, snd: TA[w.id].snd, icon: TA_ICONS[w.id] || w.icon }
}
export const folders = kid => kid.set.lang === 'ta' ? FOLDERS.map(f => ({ ...f, name: TA_FOLDERS[f.id], icon: TA_ICONS[f.id] || f.icon })) : FOLDERS
export const inflect = (words, lang) => (lang === 'ta' ? inflectTa(words) : words)
export const arrange = (words, lang) => (lang === 'ta' ? arrangeTa(words) : words)
// A recording belongs to one language, so an English clip never plays for a Tamil word.
export const voiceKey = (kid, id) => (kid.set.lang === 'ta' ? 'ta_' : '') + id
export const findWord = (kid, id) => kid.custom.find(w => w.id === id) || loc(WORDS[id], kid.set.lang)

// Hidden words leave an empty slot (null) so that nothing else moves.
export function folderWords(kid, folderId) {
  const f = FOLDERS.find(x => x.id === folderId)
  let list = f ? f.words : []
  if (folderId === 'core') list = list.slice(0, LEVELS[kid.set.level])
  const slots = list.filter(w => !w.only || w.only === kid.set.lang).map(w => (kid.hidden.includes(w.id) ? null : loc(w, kid.set.lang)))
  return [...slots, ...kid.custom.filter(w => w.folder === folderId)]
}

// Voices differ hugely in quality. Natural ones first, joke and robot voices last.
export const speaks = (v, lang) => new RegExp(`^${lang}([-_]|$)`, 'i').test(v.lang)
export const isOnline = v => v.localService === false || /network|online/i.test(v.name + v.voiceURI)
export function voiceScore(v) {
  const n = v.name + ' ' + v.voiceURI
  if (/espeak|eloquence|\b(albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i.test(n)) return -5
  return /premium/i.test(n) ? 4 : /natural|neural|enhanced/i.test(n) ? 3 : /siri|google|samantha|karen|daniel|moira|tessa|rishi|vani/i.test(n) ? 2 : /compact/i.test(n) ? 0 : 1
}
export const sortVoices = (list, lang) => list.filter(v => speaks(v, lang)).sort((a, b) => voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name))
// The automatic choice never uses an online voice, because that would send the child's words away.
export const bestVoice = (list, lang) => sortVoices(list.filter(v => !isOnline(v)), lang)[0]
// Slower, but not so slow that voice engines smear the sounds.
export const slowRate = rate => Math.max(0.5, Math.round(rate * 70) / 100)

export const shuffle = (a, rnd = Math.random) => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}

export function makeRound(pool, n, last, rnd = Math.random) {
  const s = shuffle(pool, rnd)
  const target = s.find(w => w.id !== last) || s[0]
  // never offer two answers that look or read alike
  const seen = new Set([target.icon, target.label]); const others = []
  for (const w of s) {
    if (others.length === n - 1) break
    if (w.id === target.id || seen.has(w.icon) || seen.has(w.label)) continue
    seen.add(w.icon); seen.add(w.label); others.push(w)
  }
  return { target, options: shuffle([target, ...others], rnd) }
}

export const goalScore = trials => {
  const n = trials.length
  return { n, own: trials.filter(t => t.r === 'own').length, help: trials.filter(t => t.r === 'help').length }
}

const cell = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v }
export function toCSV(kid) {
  const rows = [['Section', 'Item', 'Date', 'Count', 'Own', 'With help', 'Trials']]
  for (const [id, n] of Object.entries(kid.stats.words).sort((a, b) => b[1] - a[1])) rows.push(['Words', findWord(kid, id)?.label || id, '', n, '', '', ''])
  for (const [d, n] of Object.entries(kid.stats.days).sort()) rows.push(['Words per day', '', d, n, '', '', ''])
  for (const [a, days] of Object.entries(kid.stats.acts)) for (const [d, r] of Object.entries(days)) rows.push(['Activities', a, d, '', r.own, r.help, r.own + r.help])
  for (const g of kid.goals) {
    const by = {}
    for (const t of g.trials) (by[t.d] ||= []).push(t)
    for (const [d, ts] of Object.entries(by)) { const s = goalScore(ts); rows.push(['Goals', g.text, d, '', s.own, s.help, s.n]) }
  }
  return rows.map(r => r.map(cell).join(',')).join('\r\n')
}

export const gateQuestion = (rnd = Math.random) => { const a = 6 + Math.floor(rnd() * 4), b = 3 + Math.floor(rnd() * 7); return { a, b, answer: a * b } }

const ID = /^[\w-]{1,60}$/
// A backup is a file from outside: check its shape before trusting it.
export function readBackup(text) {
  let j
  try { j = JSON.parse(text) } catch { throw new Error('That file is not a Mynah backup.') }
  if (j?.app !== 'mynah' || !Array.isArray(j.state?.kids) || !j.state.kids.length) throw new Error('That file is not a Mynah backup.')
  for (const k of j.state.kids) if (!ID.test(k?.id) || !Array.isArray(k.custom ?? []) || (k.custom || []).some(w => !ID.test(w?.id) || typeof w.label !== 'string')) throw new Error('This backup is damaged, so nothing was changed.')
  const media = {}
  for (const [id, v] of Object.entries(j.media || {})) if (ID.test(id) && /^data:(image\/(jpeg|png|webp)|audio\/wav);base64,[A-Za-z0-9+/=]+$/.test(v)) media[id] = v
  return { state: migrate(j.state), media }
}
