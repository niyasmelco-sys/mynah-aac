import { useEffect, useRef, useState } from 'react'
import { FOLDERS, KINDS, SOUNDS, WORDS } from './vocab.js'
import { dayKey, findWord, folderWords, goalScore, newKid, newState, readBackup, toCSV, uid } from './logic.js'
import { delMedia, getState, kidMedia, makeBackup, putMedia, replaceState, update, updateKid, useKid, useStore } from './store.js'
import { canRecord, loadVoices, playMedia, record, sayWord, speak } from './sound.js'
import { saveFile, shrinkPhoto } from './files.js'
import { Pic, Sheet, WordPic, relock } from './ui.jsx'
import { WordPicker } from './Plan.jsx'
import Privacy from './Privacy.jsx'

const TABS = ['Settings', 'Words', 'Goals', 'Progress', 'Children', 'Guide']
const AVATARS = ['lion', 'cat-face', 'panda', 'koala', 'fox', 'rabbit-face', 'butterfly', 't-rex', 'unicorn', 'rocket']
const TONES = ['', 'light', 'medium-light', 'medium', 'medium-dark', 'dark']

// Two-step delete, so nothing is lost to one stray tap.
function Sure({ children, ask, onYes }) {
  const [on, set] = useState(false)
  return on ? <span className="row sure"><b>{ask}</b><button className="btn danger" onClick={() => { set(false); onYes() }}>Delete</button><button className="btn" onClick={() => set(false)}>Keep</button></span>
    : <button className="btn" onClick={() => set(true)}>{children}</button>
}
const Seg = ({ label, note, value, options, onChange }) => <fieldset className="field"><legend>{label}</legend>{note && <p>{note}</p>}
  <div className="row seg">{options.map(([v, t]) => <button key={String(v)} aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}</div></fieldset>
const Check = ({ id, label, note, value, onChange }) => <label className="field check" htmlFor={id}><input type="checkbox" role="switch" id={id} checked={value} onChange={e => onChange(e.target.checked)} /><span><b>{label}</b>{note && <small>{note}</small>}</span></label>
const Range = ({ id, label, value, min, max, onChange, lo, hi }) => <label className="field range" htmlFor={id}><b>{label}</b><span><small>{lo}</small><input type="range" id={id} min={min} max={max} step=".05" value={value} onChange={e => onChange(+e.target.value)} /><small>{hi}</small></span></label>

function Settings() {
  const kid = useKid(), s = kid.set, [voices, setVoices] = useState([])
  const set = (k, v) => updateKid(x => { x.set[k] = v })
  useEffect(() => { loadVoices().then(setVoices); const t = setTimeout(() => loadVoices().then(setVoices), 1200); return () => clearTimeout(t) }, [])
  const langs = [...new Set(voices.map(v => v.lang))].sort((a, b) => (b.startsWith('en') - a.startsWith('en')) || a.localeCompare(b))
  return <div className="cols">
    <section className="panel"><h2>Voice</h2>
      <label className="field" htmlFor="voice"><b>Voice on this device</b><select id="voice" value={s.voice} onChange={e => { set('voice', e.target.value); setTimeout(() => speak('Hello, this is my voice'), 50) }}><option value="">Device default</option>{langs.map(l => <optgroup key={l} label={l}>{voices.filter(v => v.lang === l).map((v, i) => <option key={v.voiceURI + i} value={v.voiceURI}>{v.name}</option>)}</optgroup>)}</select></label>
      {!voices.length && <p>No voices found. Add one in your device settings, under Text-to-speech or Spoken Content.</p>}
      <Range id="rate" label="Speed" lo="Slow" hi="Fast" min=".5" max="1.3" value={s.rate} onChange={v => set('rate', v)} />
      <Range id="pitch" label="Pitch" lo="Deep" hi="High" min=".6" max="1.6" value={s.pitch} onChange={v => set('pitch', v)} />
      <button className="btn" onClick={() => speak('I want to play with the ball')}>Test the voice</button>
    </section>
    <section className="panel"><h2>Talk screen</h2>
      <Seg label="Main words shown" note="Words never move when you add more, so learned reaching stays right." value={s.level} options={[[1, '12'], [2, '24'], [3, '48']]} onChange={v => set('level', v)} />
      <Seg label="Pictures in a row" value={s.cols} options={[[0, 'Auto'], [2, '2'], [3, '3'], [4, '4'], [6, '6'], [8, '8']]} onChange={v => set('cols', v)} />
      <Seg label="Tiles show" value={s.labels} options={[['both', 'Picture and word'], ['pic', 'Picture'], ['text', 'Word']]} onChange={v => set('labels', v)} />
      <Check id="speakTap" label="Say each word when tapped" value={s.speakTap} onChange={v => set('speakTap', v)} />
      <Check id="goHome" label="Return to main words after each pick" value={s.goHome} onChange={v => set('goHome', v)} />
      <Check id="clearAfter" label="Clear the sentence after speaking" value={s.clearAfter} onChange={v => set('clearAfter', v)} />
    </section>
    <section className="panel"><h2>Touch</h2>
      <Seg label="Hold a picture to choose it" note="Helps when hands brush the screen on the way." value={s.hold} options={[[0, 'Tap'], [300, '0.3 s'], [600, '0.6 s'], [1000, '1 s']]} onChange={v => set('hold', v)} />
      <Seg label="Ignore repeated taps for" value={s.repeat} options={[[0, 'Off'], [300, '0.3 s'], [800, '0.8 s'], [1500, '1.5 s']]} onChange={v => set('repeat', v)} />
    </section>
    <section className="panel"><h2>Senses</h2>
      <Seg label="Movement" value={s.motion} options={[['full', 'Playful'], ['calm', 'Calm'], ['off', 'Still']]} onChange={v => set('motion', v)} />
      <Seg label="Colours" value={s.look} options={[['light', 'Bright'], ['dim', 'Dim'], ['contrast', 'High contrast']]} onChange={v => set('look', v)} />
      <Check id="chimes" label="Soft chimes" value={s.chimes} onChange={v => set('chimes', v)} />
      <Seg label="Choices in Find it and Match" value={s.choices} options={[[2, '2'], [3, '3'], [4, '4'], [6, '6']]} onChange={v => set('choices', v)} />
    </section>
  </div>
}

function VoiceClip({ id, onChange }) {
  const [st, setSt] = useState('idle'), [msg, setMsg] = useState(''), r = useRef(), live = useRef(true)
  useEffect(() => { live.current = true; return () => { live.current = false; r.current?.stop().catch(() => {}) } }, [])
  const stop = async () => { const x = r.current; if (!x) return; r.current = null; setSt('busy'); try { const wav = await x.stop(), n = uid(); if (!live.current) return; await putMedia(n, wav); onChange(n); playMedia(n) } catch { setMsg('That did not record. Try once more.') } setSt('idle') }
  const start = async () => { setMsg(''); setSt('busy'); try { const x = await record(stop); if (!live.current) return x.stop().catch(() => {}); r.current = x; setSt('on') } catch { setMsg('The microphone is not available. Allow it in the device settings.'); setSt('idle') } }
  return <div className="field"><b>Your own voice</b><div className="row">
    {canRecord() ? <button type="button" className={'btn mic' + (st === 'on' ? ' on' : '')} disabled={st === 'busy'} onClick={st === 'on' ? stop : start}>{st === 'on' ? 'Stop' : id ? 'Record again' : 'Record'}</button> : <span>Recording is not available here.</span>}
    {id && <><button type="button" className="btn" onClick={() => playMedia(id)}>Play</button><button type="button" className="btn" onClick={() => onChange(null)}>Remove</button></>}</div>{msg && <p role="alert">{msg}</p>}</div>
}

function EditWord({ w, onClose }) {
  const isNew = !w, own = isNew || w.custom, kid = useKid()
  const [d, setD] = useState(() => w ? { ...w } : { id: 'my-' + uid(), label: '', say: '', icon: 'star', kind: 'noun', anim: 'pop', folder: 'mine', custom: true })
  const [voice, setVoice] = useState(own ? d.aud : kid.voices[w.id]), [pick, setPick] = useState(false), [msg, setMsg] = useState(''), keep = useRef(false)
  const made = useRef([]), saved = useRef([w?.img, own ? w?.aud : kid.voices[w.id]].filter(Boolean))
  // recordings and photos that end up unused are deleted when the sheet closes
  useEffect(() => () => { const using = keep.current || saved.current; [...made.current, ...saved.current].filter(m => !using.includes(m)).forEach(delMedia) }, [])
  const f = (k, v) => setD(x => ({ ...x, [k]: v }))
  const photo = async e => { const file = e.target.files[0]; e.target.value = ''; if (!file) return; setMsg(''); try { const n = uid(); await putMedia(n, await shrinkPhoto(file)); made.current.push(n); f('img', n) } catch { setMsg('That picture could not be opened. Try a JPEG or PNG.') } }
  const save = e => {
    e.preventDefault(); const label = d.label.trim(); if (!label) return
    keep.current = [d.img, voice].filter(Boolean)
    updateKid(k => {
      if (!own) { if (voice) k.voices[w.id] = voice; else delete k.voices[w.id]; return }
      const n = { ...d, label, say: d.say?.trim() || '', aud: voice || undefined }, i = k.custom.findIndex(x => x.id === n.id)
      i < 0 ? k.custom.push(n) : k.custom[i] = n
    }); onClose()
  }
  const remove = () => { keep.current = []; updateKid(k => { k.custom = k.custom.filter(x => x.id !== w.id); k.plan.steps = k.plan.steps.filter(x => x !== w.id); k.plan.done = []; for (const p of ['first', 'then']) if (k.plan[p] === w.id) k.plan[p] = '' }); onClose() }
  return <Sheet title={isNew ? 'Add a word' : own ? 'Change word' : w.label} onClose={onClose}><form className="edit" onSubmit={save}>
    <div className={'tile k-' + d.kind}><WordPic w={d} /><span>{d.label || 'New word'}</span></div>
    <div className="fields">{own && <>
      <label className="field" htmlFor="w-label"><b>Word</b><input id="w-label" value={d.label} maxLength={40} required onChange={e => f('label', e.target.value)} /></label>
      <label className="field" htmlFor="w-say"><b>Say it as (optional)</b><input id="w-say" value={d.say || ''} maxLength={200} onChange={e => f('say', e.target.value)} /></label>
      <div className="field"><b>Picture</b><div className="row"><label className="btn">Take photo<input type="file" accept="image/*" capture="environment" onChange={photo} /></label><label className="btn">Choose photo<input type="file" accept="image/*" onChange={photo} /></label><button type="button" className="btn" onClick={() => setPick(true)}>Use a symbol</button></div>{msg && <p role="alert">{msg}</p>}</div>
      <div className="duo"><label className="field" htmlFor="w-folder"><b>Folder</b><select id="w-folder" value={d.folder} onChange={e => f('folder', e.target.value)}>{FOLDERS.filter(x => x.id !== 'abc').map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label className="field" htmlFor="w-kind"><b>Colour group</b><select id="w-kind" value={d.kind} onChange={e => f('kind', e.target.value)}>{Object.entries(KINDS).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label></div></>}
      <VoiceClip id={voice} onChange={n => { if (n) made.current.push(n); setVoice(n || undefined) }} />
      <div className="row"><button className="btn go">Save</button>{own && !isNew && <Sure ask="Delete this word?" onYes={remove}>Delete word</Sure>}</div></div>
  </form>{pick && <WordPicker title="Choose a symbol" onClose={() => setPick(false)} onPick={p => { setD(x => ({ ...x, icon: p.icon, img: p.img })); setPick(false) }} />}</Sheet>
}

function Words() {
  const kid = useKid(), [f, setF] = useState('mine'), [edit, setEdit] = useState(null)
  const list = f === 'sounds' ? SOUNDS.map(s => ({ id: 'snd-' + s.id, label: s.letter, say: s.say, icon: 'mouth', kind: 'soc' })) : [...FOLDERS.find(x => x.id === f).words, ...kid.custom.filter(w => w.folder === f)]
  const toggle = id => updateKid(k => { k.hidden = k.hidden.includes(id) ? k.hidden.filter(x => x !== id) : [...k.hidden, id] })
  return <section className="panel"><h2>Words</h2><p>Add your own words with photos, record a familiar voice, or hide words that are too much for now. A hidden word leaves its space empty, so the others stay put.</p>
    <div className="row"><button className="btn go" onClick={() => setEdit('new')}>Add a word</button><select id="word-folder" aria-label="Folder" value={f} onChange={e => setF(e.target.value)}>{FOLDERS.filter(x => x.id !== 'abc').map(x => <option key={x.id} value={x.id}>{x.name}</option>)}<option value="sounds">Speech sounds</option></select></div>
    <ul className="wordlist">{list.map(w => { const off = kid.hidden.includes(w.id); return <li key={w.id} className={off ? 'off' : ''}><WordPic w={w} /><b>{w.label}</b>{(w.aud || kid.voices[w.id]) && <small>Your voice</small>}
      <button className="btn sm" onClick={() => setEdit(w)} aria-label={(w.custom ? 'Edit ' : 'Record ') + w.label}>{w.custom ? 'Edit' : 'Record'}</button>{!w.custom && f !== 'sounds' && <button className="btn sm" onClick={() => toggle(w.id)} aria-label={(off ? 'Show ' : 'Hide ') + w.label}>{off ? 'Show' : 'Hide'}</button>}</li> })}</ul>
    {!list.length && <p className="empty">Nothing here yet. Start with a photo of someone the child loves.</p>}
    {edit && <EditWord w={edit === 'new' ? null : edit} onClose={() => setEdit(null)} />}</section>
}

function Goals() {
  const kid = useKid(), [t, setT] = useState(''), today = dayKey()
  const add = e => { e.preventDefault(); if (!t.trim()) return; updateKid(k => k.goals.unshift({ id: uid(), text: t.trim(), trials: [] })); setT('') }
  const mark = (id, r) => updateKid(k => k.goals.find(g => g.id === id).trials.push({ d: dayKey(), r }))
  return <section className="panel"><h2>Goals</h2><p>For therapists and teachers: write a goal, then tally each try during a session.</p>
    <form className="row" onSubmit={add}><input id="goal" aria-label="New goal" placeholder="Asks for “more” with two words" value={t} maxLength={160} onChange={e => setT(e.target.value)} /><button className="btn go">Add goal</button></form>
    {!kid.goals.length && <p className="empty">No goals yet. Add one from the child’s plan.</p>}
    <ul className="goals">{kid.goals.map(g => { const a = goalScore(g.trials.filter(x => x.d === today)), all = goalScore(g.trials); return <li key={g.id}><h3>{g.text}</h3>
      <div className="row"><button className="btn go" onClick={() => mark(g.id, 'own')}>On their own</button><button className="btn" onClick={() => mark(g.id, 'help')}>With help</button><button className="btn" onClick={() => mark(g.id, 'not')}>Not yet</button><button className="btn" disabled={!g.trials.length} onClick={() => updateKid(k => k.goals.find(x => x.id === g.id).trials.pop())}>Undo</button></div>
      <p><b>Today:</b> {a.n ? `${a.own} of ${a.n} on their own (${Math.round(a.own / a.n * 100)}%), ${a.help} with help` : 'no tries yet'}<br /><b>So far:</b> {all.n ? `${all.own} of ${all.n} on their own (${Math.round(all.own / all.n * 100)}%), ${all.help} with help` : 'no tries yet'}</p>
      <Sure ask="Delete this goal and its tallies?" onYes={() => updateKid(k => { k.goals = k.goals.filter(x => x.id !== g.id) })}>Delete goal</Sure></li> })}</ul></section>
}

const ACTS = { find: 'Find it', match: 'Match', build: 'Make a sentence' }
function Progress() {
  const kid = useKid(), { words, days, acts } = kid.stats, [msg, setMsg] = useState('')
  const top = Object.entries(words).sort((a, b) => b[1] - a[1]), week = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return dayKey(d) })
  const total = week.reduce((n, d) => n + (days[d] || 0), 0)
  const save = async () => { try { await saveFile(`mynah-progress-${dayKey()}.csv`, '\ufeff' + toCSV(kid), 'text/csv'); setMsg('Your spreadsheet file is ready to save.') } catch { setMsg('The file could not be saved on this device.') } }
  return <section className="panel"><h2>Progress{kid.name && ' for ' + kid.name}</h2>
    <dl className="figures"><div><dt>Words tapped in the last 7 days</dt><dd>{total}</dd></div><div><dt>Different words used, ever</dt><dd>{top.length}</dd></div><div><dt>Days used in the last 7</dt><dd>{week.filter(d => days[d]).length}</dd></div></dl>
    <div className="cols"><div><h3>Activities, all time</h3><table><thead><tr><th>Activity</th><th>First try</th><th>With help</th></tr></thead><tbody>{Object.entries(ACTS).map(([id, n]) => { const r = Object.values(acts[id] || {}), s = k => r.reduce((a, x) => a + x[k], 0); return <tr key={id}><td>{n}</td><td>{s('own')}</td><td>{s('help')}</td></tr> })}</tbody></table></div>
      <div><h3>Most used words</h3>{top.length ? <table><thead><tr><th>Word</th><th>Times</th></tr></thead><tbody>{top.slice(0, 12).map(([id, n]) => <tr key={id}><td>{findWord(kid, id)?.label || 'Deleted word'}</td><td>{n}</td></tr>)}</tbody></table> : <p>Words will appear here once the Talk screen is used.</p>}</div></div>
    <button className="btn" onClick={save}>Save as spreadsheet (CSV)</button>{msg && <p role="status">{msg}</p>}
    <p>These counts stay on this device. Tapping counts include adults showing the way.</p></section>
}

function Children() {
  const st = useStore(), kid = useKid(), [msg, setMsg] = useState(''), [restore, setRestore] = useState(null)
  const backup = async () => { try { await saveFile(`mynah-backup-${dayKey()}.json`, await makeBackup(), 'application/json'); setMsg('Your backup file is ready. Keep it somewhere safe: it holds photos and recordings.') } catch { setMsg('The backup could not be saved on this device.') } }
  const open = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { setRestore(readBackup(await f.text())); setMsg('') } catch (x) { setMsg(x.message) } }
  const doRestore = async () => { const old = getState().kids.flatMap(kidMedia); for (const [id, v] of Object.entries(restore.media)) await putMedia(id, v); await replaceState(restore.state); old.filter(id => !restore.media[id]).forEach(delMedia); setRestore(null); setMsg('Everything from the backup is back.') }
  return <><section className="panel"><h2>Children</h2><p>Each child has their own words, voice, goals and settings.</p>
    <div className="kids">{st.kids.map(k => <button key={k.id} aria-pressed={k.id === st.active} onClick={() => update(s => { s.active = k.id })}><Pic icon={k.avatar} /><b>{k.name || 'My child'}</b></button>)}<button onClick={() => { const k = newKid(''); update(s => { s.kids.push(k); s.active = k.id }) }}><span className="plus">+</span><b>Add a child</b></button></div>
    <label className="field" htmlFor="kid-name"><b>First name or nickname</b><input id="kid-name" value={kid.name} maxLength={30} autoComplete="off" onChange={e => updateKid(k => { k.name = e.target.value })} /></label>
    <fieldset className="field"><legend>Picture</legend><div className="row avatars">{AVATARS.map(a => <button key={a} aria-pressed={a === kid.avatar} aria-label={a.replace(/-/g, ' ')} onClick={() => updateKid(k => { k.avatar = a })}><Pic icon={a} /></button>)}</div></fieldset>
    <fieldset className="field"><legend>Skin colour of people and hands</legend><div className="row avatars">{TONES.map((t, i) => <button key={t} aria-pressed={t === kid.set.tone} aria-label={'Skin colour ' + (i + 1)} onClick={() => updateKid(k => { k.set.tone = t })}><Pic icon="hand-with-fingers-splayed" skin={t} /></button>)}</div></fieldset>
    {st.kids.length > 1 && <Sure ask={`Delete ${kid.name || 'this child'} and all their words and goals?`} onYes={() => { kidMedia(kid).forEach(delMedia); update(s => { s.kids = s.kids.filter(k => k.id !== kid.id); s.active = s.kids[0].id }) }}>Delete this child</Sure>}</section>
    <section className="panel"><h2>Backup</h2><p>A child’s voice should never be lost with a device. Save a backup after big changes, and use it to move to another tablet or phone.</p><div className="row"><button className="btn go" onClick={backup}>Save a backup</button><label className="btn">Open a backup<input type="file" accept=".json,application/json" onChange={open} /></label></div>
      {restore && <div className="row sure"><b>Replace everything on this device with this backup ({restore.state.kids.length} {restore.state.kids.length === 1 ? 'child' : 'children'})?</b><button className="btn danger" onClick={doRestore}>Replace</button><button className="btn" onClick={() => setRestore(null)}>Cancel</button></div>}{msg && <p role="status">{msg}</p>}</section>
    <section className="panel"><h2>Erase</h2><p>Removes every child, photo, recording and tally from this device.</p><Sure ask="Erase everything?" onYes={async () => { getState().kids.flatMap(kidMedia).forEach(delMedia); await replaceState(newState()); relock() }}>Erase all data</Sure></section></>
}

const Guide = () => <><section className="panel prose"><h2>How to help a child use Mynah</h2>
  <h3>Show, do not test</h3><p>Tap the words yourself while you talk: “<b>go</b> outside”, “<b>more</b> bubbles”. Children learn this language the way they learn any other, by seeing it used around them.</p>
  <h3>Wait</h3><p>After you ask or show something, count slowly to ten. Many children need that long to plan a reply.</p>
  <h3>Every tap means something</h3><p>Answer it as if it was on purpose. Exploring and repeating are how babbling sounds on a talker.</p>
  <h3>Keep it within reach</h3><p>This is the child’s voice. Never take it away as a consequence, and keep it charged and close by.</p>
  <h3>Do not hold back words</h3><p>Start with 12 or 24 main words if the screen feels busy, but there is no test to pass before seeing more. Using pictures to talk does not stop speech from developing.</p>
  <h3>Speech sounds</h3><p>The mouth pictures are simplified and device voices say sounds imperfectly. Record your own model in Words, under Speech sounds. A speech and language therapist can say which sounds to work on.</p>
  <h3>Stay inside the app</h3><p>On iPhone and iPad use Guided Access. On Android use App pinning. Both are in the device settings.</p>
  <p>Mynah supports communication and practice. It does not diagnose or treat any condition and does not replace a therapist. It cannot call for help in an emergency.</p></section>
  <section className="panel prose"><Privacy /></section>
  <section className="panel prose"><h2>Credits</h2><p>Picture symbols: Fluent Emoji, © Microsoft Corporation, MIT licence. Lettering: Lexend, SIL Open Font Licence. Place words and Mynah the bird are drawn for this app.</p></section></>

export default function Grownups() {
  const [tab, setTab] = useState('Settings'), kid = useKid(), top = useRef()
  useEffect(() => { top.current.scrollTop = 0 }, [tab])
  const View = { Settings, Words, Goals, Progress, Children, Guide }[tab]
  return <main className="grown" ref={top}><header><h1>Grown-ups</h1><span className="who"><Pic icon={kid.avatar} />{kid.name || 'My child'}</span></header>
    <nav className="tabs" aria-label="Grown-up pages">{TABS.map(t => <button key={t} aria-current={t === tab || undefined} onClick={() => setTab(t)}>{t}</button>)}</nav><View key={tab === 'Children' ? tab : kid.id} /></main>
}
