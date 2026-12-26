import { useEffect, useRef, useState } from 'react'
import { folderWords, folders, inflect } from './logic.js'
import { lang, tr } from './lang.js'
import { countWord, updateKid, useKid } from './store.js'
import { saySentence, sayWord, speak, hush, onWord } from './sound.js'
import { Mynah, Pic, Tile, WordPic } from './ui.jsx'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'
// Tamil letters in school order. A vowel sign can only follow a consonant.
const TA_KEYS = ['அஆஇஈஉஊஎஏஐஒஓஔஃ', 'கஙசஞடணதநபமயரலவழளறனஜஷஸஹ'], TA_SIGNS = ['ா', 'ி', 'ீ', 'ு', 'ூ', 'ெ', 'ே', 'ை', 'ொ', 'ோ', 'ௌ', '்']
function TamilKeys({ t, setT }) {
  const ok = TA_KEYS[1].includes(t.at(-1) || ' ')
  const add = x => { const n = t + x; setT(n); if (x !== '்') speak(TA_SIGNS.includes(x) ? n.slice(-2) : x) }
  return <>{[...TA_KEYS[0]].map(l => <button type="button" key={l} className="vowel" onClick={() => add(l)}>{l}</button>)}{[...TA_KEYS[1]].map(l => <button type="button" key={l} onClick={() => add(l)}>{l}</button>)}
    {TA_SIGNS.map(l => <button type="button" key={l} className="sign" disabled={!ok} onClick={() => add(l)}>{ok ? t.at(-1) + l : '◌' + l}</button>)}</>
}
function Spell({ add }) {
  const [t, setT] = useState('')
  const done = () => { const s = t.trim(); if (s) { add({ id: 'typed', label: s, icon: 'input-latin-letters', kind: 'misc', typed: true }); setT('') } }
  return <form className="spell" onSubmit={e => { e.preventDefault(); done() }}>
    <div className="typed"><input id="spell" aria-label={tr('Type a word')} value={t} maxLength={120} autoComplete="off" autoCapitalize="none" onChange={e => setT(e.target.value)} placeholder={tr('Type or tap letters')} />
      <button type="button" className="btn" onClick={() => setT(t.slice(0, -1))} disabled={!t}>{tr('Delete')}</button><button className="btn go" disabled={!t.trim()}>{tr('Add word')}</button></div>
    <div className={'keys ' + lang()}>{lang() === 'ta' ? <TamilKeys t={t} setT={setT} /> : <>{[...LETTERS].map(l => <button type="button" key={l} onClick={() => { setT(t + l); speak(l.toUpperCase()) }}>{l}</button>)}</>}
      <button type="button" className="space" onClick={() => setT(t + ' ')}>{tr('space')}</button></div>
  </form>
}

let count = 0
export default function Talk({ folder, setFolder, sentence, setSentence }) {
  const kid = useKid(), s = kid.set, strip = useRef(), rail = useRef(), grid = useRef(), [undo, setUndo] = useState(null), [now, setNow] = useState(null)
  useEffect(() => onWord(w => setNow(w && w.key)), [])
  useEffect(() => { strip.current.scrollLeft = 1e6 }, [sentence.length])
  useEffect(() => {
    grid.current.scrollTop = 0
    // keep the chosen folder in sight without moving the page
    const r = rail.current, b = r.querySelector('[aria-current]')
    if (b) { r.scrollLeft = b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2; r.scrollTop = b.offsetTop - r.clientHeight / 2 + b.offsetHeight / 2 }
  }, [folder])
  const add = w => {
    setUndo(null); setSentence(x => [...x, { ...w, key: ++count }]); if (!w.typed) countWord(w.id)
    if (s.speakTap || w.folder === 'quick') sayWord(w)
    if (s.goHome && folder !== 'core') setFolder('core')
  }
  const clear = () => { hush(); setUndo(sentence); setSentence([]) }
  const talk = async () => { if (!sentence.length) return; const said = sentence; await saySentence(said); if (s.clearAfter) setSentence(x => (x === said ? [] : x)) }
  const words = folderWords(kid, folder), shown = inflect(sentence, s.lang)
  return <main className="talk">
    <div className="bar">
      <button className="strip" ref={strip} onClick={talk} aria-label={sentence.length ? tr('Say: {x}', { x: shown.map(w => w.label).join(' ') }) : tr('Your sentence is empty')}>
        {sentence.length ? shown.map((w, i) => <span key={i} className={'chip k-' + w.kind + (now === w.key ? ' now' : '')}>{!w.typed && <WordPic w={w} />}<b>{w.label}</b></span>) : <em>{tr('Tap a picture to talk')}</em>}
      </button>
      {undo ? <button className="tool" onClick={() => { setSentence(undo); setUndo(null) }}><Ico d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10" />{tr('Undo')}</button>
        : <button className="tool" disabled={!sentence.length} onClick={() => setSentence(sentence.slice(0, -1))}><Ico d="M9 6h12v12H9l-6-6zM13 10l4 4M17 10l-4 4" />{tr('Back')}</button>}
      <button className="tool" disabled={!sentence.length} onClick={clear}><Ico d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />{tr('Clear')}</button>
      <button className="tool slow" aria-pressed={s.slow} aria-label={tr('Slow speech')} onClick={() => { const on = !s.slow; updateKid(k => { k.set.slow = on }); speak(tr(on ? 'Slow' : 'Normal speed')) }}><Pic icon="turtle" /><span>{tr('Slow')}</span></button>
      <button className="say" onClick={talk} aria-label={tr('Speak the sentence')}><Mynah /><span>{tr('Speak')}</span></button>
    </div>
    <nav className="rail" ref={rail} aria-label={tr('Word folders')}>
      {folders(kid).map(f => <button key={f.id} aria-current={f.id === folder || undefined} data-folder={f.id} onClick={() => setFolder(f.id)}><Pic icon={f.icon} />{f.name}</button>)}
    </nav>
    <section className={'grid' + (folder === 'quick' ? ' phrases' : '')} ref={grid} style={s.cols ? { '--cols': s.cols } : undefined} aria-label={folders(kid).find(f => f.id === folder)?.name}>
      {folder === 'abc' ? <Spell add={add} /> : words.map((w, i) => w ? <Tile key={w.id} w={w} onPick={add} /> : <i key={i} className="gap" />)}
      {folder === 'mine' && !words.length && <p className="empty">{tr('Add photos of the people, food and places this child loves, in Grown-ups, then Words.')}</p>}
    </section>
  </main>
}
export const Ico = ({ d }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
