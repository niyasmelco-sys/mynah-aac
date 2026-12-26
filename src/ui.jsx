import { useEffect, useRef, useState } from 'react'
import icons from './icons.gen.js'
import { ART } from './art.js'
import { useKid, useMedia } from './store.js'
import { onTalking } from './sound.js'
import { gateQuestion } from './logic.js'
import { tr } from './lang.js'

const SKIN = { '': '#ffc83d', light: '#f7dece', 'medium-light': '#f3d2a2', medium: '#d5ab88', 'medium-dark': '#af7e57', dark: '#7c533e' }

export function Pic({ icon, img, live, skin }) {
  const own = useKid().set.tone, tone = skin ?? own, src = useMedia(img)
  if (img) return <span className="pic photo">{src && <img src={src} alt="" />}</span>
  const art = icon?.startsWith('a:') && ART[icon.slice(2)]
  // Only our own bundled drawings are ever placed as markup.
  return <svg className={'pic' + (live ? ' live' : '')} viewBox="0 0 32 32" aria-hidden="true" style={{ '--skin': SKIN[tone] }}
    dangerouslySetInnerHTML={{ __html: art || icons[icon + (tone && '-' + tone)] || icons[icon] || icons.star }} />
}
export const WordPic = ({ w, live }) => <Pic icon={w.icon} img={w.img} live={live} />

// A picture that acts out its word, with a few drifting shapes around it.
const FX = { sleep: 'z', cry: 'drop', rain: 'drop', swim: 'bubble', beat: 'heart', float: 'bubble', shiver: 'flake' }
export function Scene({ w, on = true }) {
  const fx = FX[w.anim]
  return <div className={'scene k-' + w.kind + (on ? ' on' : '')}>
    <div className="shade" />
    <div className={'act act-' + w.anim}><WordPic w={w} live={on} /></div>
    {on && fx && [0, 1, 2, 3].map(i => <i key={i} className={'fx fx-' + fx} style={{ '--i': i }}>{fx === 'z' ? 'z' : ''}</i>)}
  </div>
}

// Tap handling shared by every word tile: optional hold time, and a guard
// against accidental repeats for children with motor difficulties.
// Width of the widest word, in ems: long Tamil words get smaller type instead of breaking.
const wide = {}, pen = document.createElement('canvas').getContext('2d')
const widest = t => wide[t] ||= (pen.font = "650 100px 'Lexend Variable','Noto Sans Tamil Variable',sans-serif", Math.max(3, ...t.split(' ').map(x => pen.measureText(x).width / 100)).toFixed(2))
let lastTap = { id: '', t: 0 }
export function Tile({ w, onPick, big, className = '', ...rest }) {
  const { hold, repeat, labels, both } = useKid().set, t = useRef(), held = useRef(false), [press, setPress] = useState(false)
  useEffect(() => () => clearTimeout(t.current), [])
  const pick = () => {
    const now = Date.now()
    if (lastTap.id === w.id && now - lastTap.t < repeat) return
    lastTap = { id: w.id, t: now }; onPick(w)
  }
  const stop = () => { clearTimeout(t.current); setPress(false) }
  return <button className={`tile k-${w.kind} ${press ? 'press' : ''} ${className}`} style={{ '--hold': hold + 'ms', '--len': widest(w.label) }} data-word={w.id}
    onPointerDown={() => { held.current = false; if (hold) { setPress(true); t.current = setTimeout(() => { held.current = true; setPress(false); pick() }, hold) } }}
    onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={e => e.preventDefault()}
    onClick={e => { if (!hold || e.detail === 0) pick() }} aria-label={w.label} {...rest}>
    {labels !== 'text' && <WordPic w={w} live={big} />}
    {labels !== 'pic' && <span>{w.label}{both && w.en && <small lang="en">{w.en}</small>}</span>}
  </button>
}

export function useTalking() { const [on, set] = useState(false); useEffect(() => onTalking(set), []); return on }

// Mynah: the bird is the voice of the app. The beak moves while words are spoken.
export function Mynah({ mood = '' }) {
  const on = useTalking()
  return <svg className={'mynah ' + mood + (on ? ' talking' : '')} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M22 66q-14 14-16 26 14-2 26-12z" fill="#1f1118" />
    <path d="M42 90v7m-5 0h10M58 90v7m-5 0h10" stroke="#f59f00" strokeWidth="4" strokeLinecap="round" />
    <path d="M18 62c0-22 12-28 18-38 6-12 34-12 40 6 4 12 6 20 6 32 0 20-14 30-32 30S18 82 18 62z" fill="#573043" />
    <path d="M36 24c6-12 34-12 40 6 2 6 3 10 4 15-14 6-36 4-50-9 2-4 4-7 6-12z" fill="#2a1620" />
    <path d="M44 58c12-4 28-2 36 8-2 16-13 26-30 26-8-4-14-22-6-34z" fill="#f6e7dc" />
    <path className="wing" d="M20 58c8-6 20-2 24 8s-2 20-6 22C24 84 18 72 20 58z" fill="#3b2130" />
    <path className="wing" d="M23 75c5 4 11 7 17 8l-2 5c-7-2-12-7-15-13z" fill="#fff" />
    <path d="M53 26c8-5 20-2 22 6s-6 12-13 10-14-12-9-16z" fill="#ffc21f" />
    <circle cx="62" cy="32" r="6.5" fill="#fff" /><circle cx="63.5" cy="32" r="4" fill="#1f1118" /><circle cx="65" cy="30.5" r="1.3" fill="#fff" />
    <path className="beak-low" d="M74 42q9 4 15 3-6 7-16 4z" fill="#e67700" />
    <path className="beak-top" d="M73 34q14 0 21 9-11 3-22 1z" fill="#ffa412" />
  </svg>
}

export function Sheet({ title, onClose, children }) {
  const ref = useRef()
  useEffect(() => {
    const was = document.activeElement
    ref.current.focus()
    const k = e => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose() }
      if (e.key !== 'Tab') return
      const f = [...ref.current.querySelectorAll('button,input,select,textarea')].filter(x => !x.disabled)
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus() }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus() }
    }
    const el = ref.current; el.addEventListener('keydown', k)
    return () => { el.removeEventListener('keydown', k); was?.focus?.() }
  }, [])
  return <div className="veil" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}>
      <header><h2>{title}</h2><button className="btn" onClick={onClose}>{tr('Close')}</button></header>
      {children}
    </div>
  </div>
}

// Grown-ups only. Once answered, it stays open for five minutes.
let openUntil = 0
export const relock = () => { openUntil = 0 }
export const unlocked = () => Date.now() < openUntil
export function Gate({ onPass, onClose }) {
  const [q, setQ] = useState(gateQuestion), [v, setV] = useState(''), [bad, setBad] = useState(false)
  const press = d => {
    const n = v + d; setBad(false)
    if (n.length < String(q.answer).length) return setV(n)
    if (+n === q.answer) { openUntil = Date.now() + 3e5; onPass() } else { setBad(true); setV(''); setQ(gateQuestion()) }
  }
  return <Sheet title={tr('Ask a grown-up')} onClose={onClose}>
    <p className="gate-q">{tr('What is {a} × {b}?', q)} <output>{v || '…'}</output></p>
    {bad && <p role="alert">{tr('Not quite. Here is a new one.')}</p>}
    <div className="pad">{[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => <button key={n} className="btn" onClick={() => press(String(n))}>{n}</button>)}</div>
  </Sheet>
}
export function useGate() {
  const [next, setNext] = useState(null)
  return [fn => unlocked() ? fn() : setNext(() => fn), next && <Gate onClose={() => setNext(null)} onPass={() => { setNext(null); next() }} />]
}
