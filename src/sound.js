import { Capacitor } from '@capacitor/core'
import { TextToSpeech } from '@capacitor-community/text-to-speech'
import { getKid, getMedia } from './store.js'
import { arrange, bestVoice, slowRate, speaks, voiceKey, voiceScore } from './logic.js'

const native = Capacitor.isNativePlatform()
const synth = !native && typeof speechSynthesis !== 'undefined' ? speechSynthesis : null
let voices = [], talking = new Set(), run = 0, player
const tell = on => talking.forEach(f => f(on))
export const onTalking = f => (talking.add(f), () => talking.delete(f))

export async function loadVoices() {
  try { voices = native ? (await TextToSpeech.getSupportedVoices()).voices : synth?.getVoices() || [] } catch { voices = [] }
  return voices
}
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices) }
else if (native) loadVoices()

export function hush() {
  run++; player?.pause(); player = null
  if (native) TextToSpeech.stop().catch(() => {}); else synth?.cancel()
  tell(false); mark(null)
}

const LOCALE = { en: 'en-US', ta: 'ta-IN' }
const isTamil = v => speaks(v, 'ta')
function pickVoice() {
  const s = getKid().set, own = voices.findIndex(v => v.voiceURI === (s.lang === 'ta' ? s.voiceTa : s.voice))
  if (own >= 0) return own
  const best = bestVoice(voices, s.lang)
  // when nothing stands out, the device's own default is the better guess
  return best && (s.lang === 'ta' || voiceScore(best) > 1) ? voices.indexOf(best) : s.lang === 'ta' ? voices.findIndex(isTamil) : -1
}
export async function hasTamilVoice() {
  if (native) try { if ((await TextToSpeech.isLanguageSupported({ lang: 'ta-IN' })).supported) return true } catch { /* ask the list instead */ }
  return (await loadVoices()).some(isTamil)
}

// Every public call below first hushes whatever is playing and takes a ticket;
// a job stops as soon as its ticket is no longer the newest.
const job = async work => { hush(); const me = run; tell(true); await work(() => me === run); if (me === run) { tell(false); mark(null) } }

// Android's WebView has no speechSynthesis, so the installed apps speak
// through the phone's own voice engine.
async function tts(text, slow, live) {
  const { lang, rate, pitch, slow: always } = getKid().set, r = slow || always ? slowRate(rate) : rate
  try {
    if (native) {
      if (!voices.length) await loadVoices()
      if (!live()) return
      const i = pickVoice()
      await TextToSpeech.speak({ text, rate: r, pitch, volume: 1, category: 'playback', lang: voices[i]?.lang || LOCALE[lang], ...(i >= 0 && { voice: i }) })
    } else if (synth) {
      await new Promise(done => {
        const u = new SpeechSynthesisUtterance(text), v = voices[pickVoice()]
        if (v) { u.voice = v; u.lang = v.lang } else u.lang = LOCALE[lang]
        u.rate = r; u.pitch = pitch
        // some browsers never fire "end": do not leave the app waiting
        const t = setTimeout(done, 1500 + text.length * 160 / r)
        u.onend = u.onerror = () => { clearTimeout(t); done() }
        synth.speak(u); synth.resume()
      })
    }
  } catch { /* no voice on this device: the picture and word still show */ }
}
const clip = src => new Promise(done => {
  const a = player = new Audio(src)
  a.onended = a.onerror = a.onpause = done
  a.play().catch(done)
})
export const speak = (text, { slow = false } = {}) => job(live => tts(text, slow, live))
export const playClip = src => job(() => clip(src))

export async function playMedia(id) { const src = await getMedia(id); if (src) await playClip(src); return !!src }

// A word uses a familiar recorded voice when a grown-up has made one.
const recording = w => getKid().voices[voiceKey(getKid(), w.id)] || w.aud
const wait = ms => new Promise(r => setTimeout(r, ms))
let marks = new Set()
const mark = w => marks.forEach(f => f(w))
export const onWord = f => (marks.add(f), () => marks.delete(f))
// In slow mode a sentence is said one word at a time with a pause between,
// and each picture lights up as it is spoken.
export const saySentence = (words, { slow = false } = {}) => job(async live => {
  words = arrange(words, getKid().set.lang)
  const steps = (slow || getKid().set.slow) && words.length > 1
  let group = []
  const talk = async () => { if (group.length && live()) { const t = group.join(' '); group = []; await tts(t, slow, live) } }
  for (const [i, w] of words.entries()) {
    if (!live()) return
    const id = recording(w), src = id && await getMedia(id)
    if (steps) {
      if (i) await wait(350)
      if (!live()) return
      mark(w)
      if (src) await clip(src); else await tts(w.say || w.label, true, live)
      continue
    }
    if (!src) { group.push(w.say || w.label); continue }
    await talk()
    if (live()) await clip(src)
  }
  await talk()
})
export const sayWord = (w, o) => saySentence([w], o)

let ctx
const audio = () => { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx } catch { return null } }
// Soft sine notes only: no buzzers, no sudden loud sounds.
export function chime(kind = 'yes') {
  if (!getKid().set.chimes) return
  const c = audio(); if (!c) return
  const notes = { yes: [523, 659, 784], done: [523, 659, 784, 1047], tap: [440], time: [659, 523, 659, 523] }[kind]
  notes.forEach((f, i) => {
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * (kind === 'time' ? .4 : .13)
    o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .03); g.gain.exponentialRampToValueAtTime(.0005, t + .5)
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + .55)
  })
}

export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder)
// Returns { stop } ; stop() resolves to a WAV data URL, which plays on every device.
export async function record(onEnd, max = 8000) {
  hush()
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
  const rec = new MediaRecorder(stream), parts = []
  rec.ondataavailable = e => e.data.size && parts.push(e.data)
  const result = new Promise((ok, no) => {
    rec.onerror = no
    rec.onstop = async () => {
      stream.getTracks().forEach(t => t.stop())
      try { ok(await toWav(new Blob(parts, { type: rec.mimeType }))) } catch (e) { no(e) }
    }
  })
  rec.start()
  const stop = () => { clearTimeout(t); if (rec.state !== 'inactive') rec.stop(); return result }
  const t = setTimeout(() => onEnd?.(), max)
  return { stop }
}
async function toWav(blob) {
  const raw = await audio().decodeAudioData(await blob.arrayBuffer()), rate = 16000
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(raw.duration * rate)), rate), s = off.createBufferSource()
  s.buffer = raw; s.connect(off.destination); s.start()
  const d = (await off.startRendering()).getChannelData(0)
  let peak = 0; for (const x of d) peak = Math.max(peak, Math.abs(x))
  const gain = peak > .02 ? Math.min(6, .9 / peak) : 1
  const v = new DataView(new ArrayBuffer(44 + d.length * 2)), w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  w(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true)
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, d.length * 2, true)
  d.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x * gain)) * 32767, true))
  return new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(new Blob([v], { type: 'audio/wav' })) })
}
