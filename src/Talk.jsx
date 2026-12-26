import { useEffect, useRef, useState } from 'react'
import { FOLDERS } from './vocab.js'
import { folderWords } from './logic.js'
import { countWord, useKid } from './store.js'
import { saySentence, sayWord, speak, hush } from './sound.js'
import { Mynah, Pic, Tile, WordPic } from './ui.jsx'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'
function Spell({ add }) {
  const [t, setT] = useState('')
  const done = () => { const s = t.trim(); if (s) { add({ id: 'typed', label: s, icon: 'input-latin-letters', kind: 'misc', typed: true }); setT('') } }
  return <form className="spell" onSubmit={e => { e.preventDefault(); done() }}>
    <div className="typed"><input id="spell" aria-label="Type a word" value={t} maxLength={120} autoComplete="off" autoCapitalize="none" onChange={e => setT(e.target.value)} placeholder="Type or tap letters" />
      <button type="button" className="btn" onClick={() => setT(t.slice(0, -1))} disabled={!t}>Delete</button><button className="btn go" disabled={!t.trim()}>Add word</button></div>
    <div className="keys">{[...LETTERS].map(l => <button type="button" key={l} onClick={() => { setT(t + l); speak(l.toUpperCase()) }}>{l}</button>)}
      <button type="button" className="space" onClick={() => setT(t + ' ')}>space</button></div>
  </form>
}

export default function Talk({ folder, setFolder, sentence, setSentence }) {
  const kid = useKid(), s = kid.set, strip = useRef(), rail = useRef(), grid = useRef(), [undo, setUndo] = useState(null)
  useEffect(() => { strip.current.scrollLeft = 1e6 }, [sentence.length])
  useEffect(() => {
    grid.current.scrollTop = 0
    // keep the chosen folder in sight without moving the page
    const r = rail.current, b = r.querySelector('[aria-current]')
    if (b) { r.scrollLeft = b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2; r.scrollTop = b.offsetTop - r.clientHeight / 2 + b.offsetHeight / 2 }
  }, [folder])
  const add = w => {
    setUndo(null); setSentence(x => [...x, w]); if (!w.typed) countWord(w.id)
    if (s.speakTap || w.folder === 'quick') sayWord(w)
    if (s.goHome && folder !== 'core') setFolder('core')
  }
  const clear = () => { hush(); setUndo(sentence); setSentence([]) }
  const talk = async () => { if (!sentence.length) return; const said = sentence; await saySentence(said); if (s.clearAfter) setSentence(x => (x === said ? [] : x)) }
  const words = folderWords(kid, folder)
  return <main className="talk">
    <div className="bar">
      <button className="strip" ref={strip} onClick={talk} aria-label={sentence.length ? 'Say: ' + sentence.map(w => w.label).join(' ') : 'Your sentence is empty'}>
        {sentence.length ? sentence.map((w, i) => <span key={i} className={'chip k-' + w.kind}>{!w.typed && <WordPic w={w} />}<b>{w.label}</b></span>) : <em>Tap a picture to talk</em>}
      </button>
      {undo ? <button className="tool" onClick={() => { setSentence(undo); setUndo(null) }}><Ico d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10" />Undo</button>
        : <button className="tool" disabled={!sentence.length} onClick={() => setSentence(sentence.slice(0, -1))}><Ico d="M9 6h12v12H9l-6-6zM13 10l4 4M17 10l-4 4" />Back</button>}
      <button className="tool" disabled={!sentence.length} onClick={clear}><Ico d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />Clear</button>
      <button className="say" onClick={talk} aria-label="Speak the sentence"><Mynah /><span>Speak</span></button>
    </div>
    <nav className="rail" ref={rail} aria-label="Word folders">
      {FOLDERS.map(f => <button key={f.id} aria-current={f.id === folder || undefined} data-folder={f.id} onClick={() => setFolder(f.id)}><Pic icon={f.icon} />{f.name}</button>)}
    </nav>
    <section className={'grid' + (folder === 'quick' ? ' phrases' : '')} ref={grid} style={s.cols ? { '--cols': s.cols } : undefined} aria-label={FOLDERS.find(f => f.id === folder)?.name}>
      {folder === 'abc' ? <Spell add={add} /> : words.map((w, i) => w ? <Tile key={w.id} w={w} onPick={add} /> : <i key={i} className="gap" />)}
      {folder === 'mine' && !words.length && <p className="empty">Add photos of the people, food and places this child loves. A grown-up can do it in <b>Grown-ups</b>, then <b>Words</b>.</p>}
    </section>
  </main>
}
export const Ico = ({ d }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
