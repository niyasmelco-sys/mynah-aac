import { useEffect, useState } from 'react'
import { clock, useClock } from './clock.js'
import { DEFAULT_STEPS, FOLDERS } from './vocab.js'
import { dayKey, findWord, folderWords } from './logic.js'
import { updateKid, useKid } from './store.js'
import { chime, hush, sayWord, speak } from './sound.js'
import { Sheet, Tile, WordPic, useGate } from './ui.jsx'

export function WordPicker({ title, onPick, onClose }) {
  const kid = useKid(), [q, setQ] = useState(''), [f, setF] = useState('actions')
  const all = q.trim() ? FOLDERS.flatMap(x => (x.id === 'core' ? x.words : folderWords(kid, x.id).filter(Boolean))).filter(w => w.label.toLowerCase().includes(q.trim().toLowerCase())) : folderWords(kid, f).filter(Boolean)
  return <Sheet title={title} onClose={onClose}>
    <div className="filters"><input id="find-word" type="search" aria-label="Search words" placeholder="Search words" value={q} onChange={e => setQ(e.target.value)} />
      <select id="pick-folder" aria-label="Folder" value={f} onChange={e => { setF(e.target.value); setQ('') }}>{FOLDERS.filter(x => x.id !== 'abc').map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
    <div className="picker">{all.map(w => <button key={w.id} className={'tile k-' + w.kind} onClick={() => onPick(w)}><WordPic w={w} /><span>{w.label}</span></button>)}{!all.length && <p>No words here yet.</p>}</div>
  </Sheet>
}

// The coloured disc shrinks so a child can see time passing without reading a clock.
function Timer() {
  const { min, end, left } = useClock()
  const p = left / (min * 60), a = p * 2 * Math.PI, big = p > .5 ? 1 : 0, sec = Math.ceil(left)
  return <section className="panel timer"><h2>Timer</h2>
    <svg viewBox="-54 -54 108 108" role="img" aria-label={`${Math.floor(sec / 60)} minutes ${sec % 60} seconds left`}><circle r="50" className="t-back" />
      {p >= .999 ? <circle r="44" className="t-fill" /> : p > 0 && <path className="t-fill" d={`M0 0V-44A44 44 0 ${big} 0 ${-44 * Math.sin(a)} ${-44 * Math.cos(a)}Z`} />}</svg>
    <p className="count">{Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}</p>
    <div className="row seg">{[1, 2, 5, 10, 15].map(m => <button key={m} aria-pressed={m === min} onClick={() => clock.choose(m)}>{m}</button>)}<span>minutes</span></div>
    <div className="row"><button className="btn go" onClick={clock.toggle}>{end ? 'Pause' : 'Start'}</button><button className="btn" onClick={() => clock.choose(min)}>Reset</button></div>
  </section>
}

export default function Plan() {
  const kid = useKid(), { plan } = kid, [edit, setEdit] = useState(false), [pick, setPick] = useState(null), [gate, gateUI] = useGate(), today = dayKey()
  const done = plan.day === today ? plan.done : []
  useEffect(() => hush, [])
  const steps = plan.steps.map(id => findWord(kid, id)), first = findWord(kid, plan.first), then = findWord(kid, plan.then)
  const now = steps.findIndex((w, i) => w && !done.includes(i))
  const set = f => updateKid(k => f(k.plan))
  const tick = i => { const on = !done.includes(i); set(p => { p.day = today; p.done = on ? [...done, i] : done.filter(x => x !== i) }); if (on) { chime(); setTimeout(() => speak(steps[i].label + ', finished'), 450) } }
  const move = (i, d) => set(p => { const [x] = p.steps.splice(i, 1); p.steps.splice(i + d, 0, x); p.done = [] })
  return <main className="plan">
    <header><h1>Plan</h1><button className="btn" onClick={() => (edit ? setEdit(false) : gate(() => setEdit(true)))}>{edit ? 'Done' : 'Change'}</button></header>
    <section className="firstthen" aria-label="First and then">{[['First', first, 'first'], ['Then', then, 'then']].map(([t, w, k]) => <div key={k}><h2>{t}</h2>
      {w ? <Tile w={w} big onPick={() => (edit ? setPick(k) : speak(`${t}, ${w.say || w.label}`))} /> : <button className="btn" onClick={() => gate(() => setPick(k))}>Choose</button>}</div>)}</section>
    <div className="two"><section className="panel"><h2>My day</h2>
      <ol className="steps">{steps.map((w, i) => w && <li key={i} className={done.includes(i) ? 'done' : i === now ? 'now' : ''}>
        <button className={'step k-' + w.kind} onClick={() => sayWord(w)}><WordPic w={w} live={i === now} /><b>{w.label}</b></button>
        {edit ? <span className="row"><button className="btn sm" disabled={!i} onClick={() => move(i, -1)} aria-label={'Move ' + w.label + ' up'}>Up</button><button className="btn sm" disabled={i === steps.length - 1} onClick={() => move(i, 1)} aria-label={'Move ' + w.label + ' down'}>Down</button><button className="btn sm" onClick={() => set(p => { p.steps.splice(i, 1); p.done = [] })} aria-label={'Remove ' + w.label}>Remove</button></span>
          : <button className="tick" role="checkbox" aria-checked={done.includes(i)} aria-label={w.label + ' finished'} onClick={() => tick(i)}><svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" /></svg></button>}
      </li>)}</ol>
      {!steps.some(Boolean) && <p>No steps yet. Tap Change to add some.</p>}
      {edit && <div className="row"><button className="btn go" onClick={() => setPick('step')}>Add a step</button><button className="btn" onClick={() => set(p => { p.steps = [...DEFAULT_STEPS]; p.done = [] })}>Use the sample day</button></div>}
    </section><Timer /></div>
    {pick && <WordPicker title={pick === 'step' ? 'Add a step' : 'Choose a picture'} onClose={() => setPick(null)} onPick={w => { set(p => { if (pick === 'step') p.steps.push(w.id); else p[pick] = w.id }); setPick(null) }} />}
    {gateUI}
  </main>
}
