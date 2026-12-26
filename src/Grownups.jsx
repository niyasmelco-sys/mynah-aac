import { counting, countOn, setCount } from './count.js'
import Install from './install.jsx'
import { useEffect, useRef, useState } from 'react'
import { FOLDERS, KINDS, SOUNDS } from './vocab.js'
import { SOUNDS_TA } from './ta.js'
import { LANGS, tr } from './lang.js'
import GuideTa from './GuideTa.jsx'
import { isOnline, sortVoices, voiceScore, dayKey, findWord, folders, goalScore, loc, newKid, newState, readBackup, toCSV, uid, voiceKey } from './logic.js'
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
  return on ? <span className="row sure"><b>{ask}</b><button className="btn danger" onClick={() => { set(false); onYes() }}>{tr('Delete')}</button><button className="btn" onClick={() => set(false)}>{tr('Keep')}</button></span>
    : <button className="btn" onClick={() => set(true)}>{children}</button>
}
const Seg = ({ label, note, value, options, onChange }) => <fieldset className="field"><legend>{label}</legend>{note && <p>{note}</p>}
  <div className="row seg">{options.map(([v, t]) => <button key={String(v)} aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}</div></fieldset>
const Check = ({ id, label, note, value, onChange }) => <label className="field check" htmlFor={id}><input type="checkbox" role="switch" id={id} checked={value} onChange={e => onChange(e.target.checked)} /><span><b>{label}</b>{note && <small>{note}</small>}</span></label>
const Range = ({ id, label, value, min, max, onChange, lo, hi }) => <label className="field range" htmlFor={id}><b>{label}</b><span><small>{lo}</small><input type="range" id={id} min={min} max={max} step=".05" value={value} onChange={e => onChange(+e.target.value)} /><small>{hi}</small></span></label>

function Settings() {
  const [count, showCount] = useState(countOn)
  const kid = useKid(), s = kid.set, [voices, setVoices] = useState([])
  const set = (k, v) => updateKid(x => { x.set[k] = v })
  useEffect(() => { loadVoices().then(setVoices); const t = setTimeout(() => loadVoices().then(setVoices), 1200); return () => clearTimeout(t) }, [])
  const ta = s.lang === 'ta', key = ta ? 'voiceTa' : 'voice', mine = sortVoices(voices, s.lang)
  return <div className="cols">
    <Install />
    <section className="panel"><h2>{tr('Language')}</h2>
      <Seg label={tr('Words, voice and screens for this child')} value={s.lang} options={LANGS} onChange={v => set('lang', v)} />
      {ta && <Check id="both" label={tr('Show the English word too')} value={s.both} onChange={v => set('both', v)} />}
    </section>
    <section className="panel"><h2>{tr('Voice')}</h2>
      <label className="field" htmlFor="voice"><b>{tr('Voice on this device')}</b><select id="voice" value={s[key]} onChange={e => { set(key, e.target.value); setTimeout(() => speak(tr('Hello, this is my voice')), 50) }}><option value="">{tr('Best voice on this device')}</option>{mine.map((v, i) => <option key={v.voiceURI + i} value={v.voiceURI}>{voiceScore(v) > 2 ? '★ ' : ''}{v.name} ({v.lang.replace('_', '-')}){isOnline(v) ? ' – ' + tr('online') : ''}</option>)}</select></label>
      {!mine.length && <p>{tr('No voices found. Add one in your device settings, under Text-to-speech or Spoken Content.')}</p>}
      <Check id="slow" label={tr('Slow speech')} note={tr('Says one word at a time and lights up each picture. The turtle on the Talk screen does the same.')} value={s.slow} onChange={v => set('slow', v)} />
      <Range id="rate" label={tr('Speed')} lo={tr('Slow')} hi={tr('Fast')} min=".5" max="1.3" value={s.rate} onChange={v => set('rate', v)} />
      <Range id="pitch" label={tr('Pitch')} lo={tr('Deep')} hi={tr('High')} min=".6" max="1.6" value={s.pitch} onChange={v => set('pitch', v)} />
      <button className="btn" onClick={() => speak(tr('I want to play with the ball'))}>{tr('Test the voice')}</button>
      <p>{tr('For a more natural voice: on iPhone and iPad, Settings, Accessibility, Spoken Content, Voices, then download one marked Enhanced or Premium. On Android, Settings, Text-to-speech, install voice data. Voices with ★ sound best. Online voices send the words to their provider.')}</p>
    </section>
    <section className="panel"><h2>{tr('Talk screen')}</h2>
      <Seg label={tr('Main words shown')} note={tr('Words never move when you add more, so learned reaching stays right.')} value={s.level} options={[[1, '12'], [2, '24'], [3, '48']]} onChange={v => set('level', v)} />
      <Seg label={tr('Pictures in a row')} value={s.cols} options={[[0, tr('Auto')], [2, '2'], [3, '3'], [4, '4'], [6, '6'], [8, '8']]} onChange={v => set('cols', v)} />
      <Seg label={tr('Tiles show')} value={s.labels} options={[['both', tr('Picture and word')], ['pic', tr('Picture')], ['text', tr('Word')]]} onChange={v => set('labels', v)} />
      <Check id="speakTap" label={tr('Say each word when tapped')} value={s.speakTap} onChange={v => set('speakTap', v)} />
      <Check id="goHome" label={tr('Return to main words after each pick')} value={s.goHome} onChange={v => set('goHome', v)} />
      <Check id="clearAfter" label={tr('Clear the sentence after speaking')} value={s.clearAfter} onChange={v => set('clearAfter', v)} />
    </section>
    <section className="panel"><h2>{tr('Touch')}</h2>
      <Seg label={tr('Hold a picture to choose it')} note={tr('Helps when hands brush the screen on the way.')} value={s.hold} options={[[0, tr('Tap')], [300, tr('0.3 s')], [600, tr('0.6 s')], [1000, tr('1 s')]]} onChange={v => set('hold', v)} />
      <Seg label={tr('Ignore repeated taps for')} value={s.repeat} options={[[0, tr('Off')], [300, tr('0.3 s')], [800, tr('0.8 s')], [1500, tr('1.5 s')]]} onChange={v => set('repeat', v)} />
    </section>
    <section className="panel"><h2>{tr('Senses')}</h2>
      <Seg label={tr('Movement')} value={s.motion} options={[['full', tr('Playful')], ['calm', tr('Calm')], ['off', tr('Still')]]} onChange={v => set('motion', v)} />
      <Seg label={tr('Colours')} value={s.look} options={[['light', tr('Bright')], ['dim', tr('Dim')], ['contrast', tr('High contrast')]]} onChange={v => set('look', v)} />
      <Check id="chimes" label={tr('Soft chimes')} value={s.chimes} onChange={v => set('chimes', v)} />
      <Seg label={tr('Choices in Find it and Match')} value={s.choices} options={[[2, '2'], [3, '3'], [4, '4'], [6, '6']]} onChange={v => set('choices', v)} />
    </section>
    {counting && <section className="panel"><h2>{tr('Anonymous counting')}</h2>
      <Check id="count" label={tr('Count this device')} note={tr('Helps us know how many people use Mynah. Counts only that the app was opened or installed, and its language. Never names, words, photos or recordings.')} value={count} onChange={v => { setCount(v); showCount(v) }} /></section>}
  </div>
}

function VoiceClip({ id, onChange }) {
  const [st, setSt] = useState('idle'), [msg, setMsg] = useState(''), r = useRef(), live = useRef(true)
  useEffect(() => { live.current = true; return () => { live.current = false; r.current?.stop().catch(() => {}) } }, [])
  const stop = async () => { const x = r.current; if (!x) return; r.current = null; setSt('busy'); try { const wav = await x.stop(), n = uid(); if (!live.current) return; await putMedia(n, wav); onChange(n); playMedia(n) } catch { setMsg(tr('That did not record. Try once more.')) } setSt('idle') }
  const start = async () => { setMsg(''); setSt('busy'); try { const x = await record(stop); if (!live.current) return x.stop().catch(() => {}); r.current = x; setSt('on') } catch { setMsg(tr('The microphone is not available. Allow it in the device settings.')); setSt('idle') } }
  return <div className="field"><b>{tr('Your own voice')}</b><div className="row">
    {canRecord() ? <button type="button" className={'btn mic' + (st === 'on' ? ' on' : '')} disabled={st === 'busy'} onClick={st === 'on' ? stop : start}>{st === 'on' ? tr('Stop') : id ? tr('Record again') : tr('Record')}</button> : <span>{tr('Recording is not available here.')}</span>}
    {id && <><button type="button" className="btn" onClick={() => playMedia(id)}>{tr('Play')}</button><button type="button" className="btn" onClick={() => onChange(null)}>{tr('Remove')}</button></>}</div>{msg && <p role="alert">{msg}</p>}</div>
}

function EditWord({ w, onClose }) {
  const isNew = !w, own = isNew || w.custom, kid = useKid(), vk = w && voiceKey(kid, w.id)
  const [d, setD] = useState(() => w ? { ...w } : { id: 'my-' + uid(), label: '', say: '', icon: 'star', kind: 'noun', anim: 'pop', folder: 'mine', custom: true })
  const [voice, setVoice] = useState(own ? d.aud : kid.voices[vk]), [pick, setPick] = useState(false), [msg, setMsg] = useState(''), keep = useRef(false)
  const made = useRef([]), saved = useRef([w?.img, own ? w?.aud : kid.voices[vk]].filter(Boolean))
  // recordings and photos that end up unused are deleted when the sheet closes
  useEffect(() => () => { const using = keep.current || saved.current; [...made.current, ...saved.current].filter(m => !using.includes(m)).forEach(delMedia) }, [])
  const f = (k, v) => setD(x => ({ ...x, [k]: v }))
  const photo = async e => { const file = e.target.files[0]; e.target.value = ''; if (!file) return; setMsg(''); try { const n = uid(); await putMedia(n, await shrinkPhoto(file)); made.current.push(n); f('img', n) } catch { setMsg(tr('That picture could not be opened. Try a JPEG or PNG.')) } }
  const save = e => {
    e.preventDefault(); const label = d.label.trim(); if (!label) return
    keep.current = [d.img, voice].filter(Boolean)
    updateKid(k => {
      if (!own) { if (voice) k.voices[vk] = voice; else delete k.voices[vk]; return }
      const n = { ...d, label, say: d.say?.trim() || '', aud: voice || undefined }, i = k.custom.findIndex(x => x.id === n.id)
      i < 0 ? k.custom.push(n) : k.custom[i] = n
    }); onClose()
  }
  const remove = () => { keep.current = []; updateKid(k => { k.custom = k.custom.filter(x => x.id !== w.id); k.plan.steps = k.plan.steps.filter(x => x !== w.id); k.plan.done = []; for (const p of ['first', 'then']) if (k.plan[p] === w.id) k.plan[p] = '' }); onClose() }
  return <Sheet title={isNew ? tr('Add a word') : own ? tr('Change word') : w.label} onClose={onClose}><form className="edit" onSubmit={save}>
    <div className={'tile k-' + d.kind}><WordPic w={d} /><span>{d.label || tr('New word')}</span></div>
    <div className="fields">{own && <>
      <label className="field" htmlFor="w-label"><b>{tr('Word')}</b><input id="w-label" value={d.label} maxLength={40} required onChange={e => f('label', e.target.value)} /></label>
      <label className="field" htmlFor="w-say"><b>{tr('Say it as (optional)')}</b><input id="w-say" value={d.say || ''} maxLength={200} onChange={e => f('say', e.target.value)} /></label>
      <div className="field"><b>{tr('Picture')}</b><div className="row"><label className="btn">{tr('Take photo')}<input type="file" accept="image/*" capture="environment" onChange={photo} /></label><label className="btn">{tr('Choose photo')}<input type="file" accept="image/*" onChange={photo} /></label><button type="button" className="btn" onClick={() => setPick(true)}>{tr('Use a symbol')}</button></div>{msg && <p role="alert">{msg}</p>}</div>
      <div className="duo"><label className="field" htmlFor="w-folder"><b>{tr('Folder')}</b><select id="w-folder" value={d.folder} onChange={e => f('folder', e.target.value)}>{folders(kid).filter(x => x.id !== 'abc').map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label className="field" htmlFor="w-kind"><b>{tr('Colour group')}</b><select id="w-kind" value={d.kind} onChange={e => f('kind', e.target.value)}>{Object.entries(KINDS).map(([k, t]) => <option key={k} value={k}>{tr(t)}</option>)}</select></label></div></>}
      <VoiceClip id={voice} onChange={n => { if (n) made.current.push(n); setVoice(n || undefined) }} />
      <div className="row"><button className="btn go">{tr('Save')}</button>{own && !isNew && <Sure ask={tr('Delete this word?')} onYes={remove}>{tr('Delete word')}</Sure>}</div></div>
  </form>{pick && <WordPicker title={tr('Choose a symbol')} onClose={() => setPick(false)} onPick={p => { setD(x => ({ ...x, icon: p.icon, img: p.img })); setPick(false) }} />}</Sheet>
}

function Words() {
  const kid = useKid(), [f, setF] = useState('mine'), [edit, setEdit] = useState(null)
  const list = f === 'sounds' ? (kid.set.lang === 'ta' ? SOUNDS_TA : SOUNDS).map(s => ({ id: 'snd-' + s.id, label: s.letter, say: s.say || s.letter, icon: 'mouth', kind: 'soc' })) : [...FOLDERS.find(x => x.id === f).words.filter(w => !w.only || w.only === kid.set.lang).map(w => loc(w, kid.set.lang)), ...kid.custom.filter(w => w.folder === f)]
  const toggle = id => updateKid(k => { k.hidden = k.hidden.includes(id) ? k.hidden.filter(x => x !== id) : [...k.hidden, id] })
  return <section className="panel"><h2>{tr('Words')}</h2><p>{tr('Add your own words with photos, record a familiar voice, or hide words that are too much for now. A hidden word leaves its space empty, so the others stay put.')}</p>
    <div className="row"><button className="btn go" onClick={() => setEdit('new')}>{tr('Add a word')}</button><select id="word-folder" aria-label={tr('Folder')} value={f} onChange={e => setF(e.target.value)}>{folders(kid).filter(x => x.id !== 'abc').map(x => <option key={x.id} value={x.id}>{x.name}</option>)}<option value="sounds">{tr('Speech sounds')}</option></select></div>
    <ul className="wordlist">{list.map(w => { const off = kid.hidden.includes(w.id); return <li key={w.id} className={off ? 'off' : ''}><WordPic w={w} /><b>{w.label}</b>{(w.aud || kid.voices[voiceKey(kid, w.id)]) && <small>Your voice</small>}
      <button className="btn sm" onClick={() => setEdit(w)} aria-label={(w.custom ? tr('Edit') : tr('Record')) + ': ' + w.label}>{w.custom ? tr('Edit') : tr('Record')}</button>{!w.custom && f !== 'sounds' && <button className="btn sm" onClick={() => toggle(w.id)} aria-label={(off ? tr('Show') : tr('Hide')) + ': ' + w.label}>{off ? tr('Show') : tr('Hide')}</button>}</li> })}</ul>
    {!list.length && <p className="empty">{tr('Nothing here yet. Start with a photo of someone the child loves.')}</p>}
    {edit && <EditWord w={edit === 'new' ? null : edit} onClose={() => setEdit(null)} />}</section>
}

const score = s => s.n ? tr('{a} of {n} on their own ({p}%), {h} with help', { a: s.own, n: s.n, p: Math.round(s.own / s.n * 100), h: s.help }) : tr('no tries yet')
function Goals() {
  const kid = useKid(), [t, setT] = useState(''), today = dayKey()
  const add = e => { e.preventDefault(); if (!t.trim()) return; updateKid(k => k.goals.unshift({ id: uid(), text: t.trim(), trials: [] })); setT('') }
  const mark = (id, r) => updateKid(k => k.goals.find(g => g.id === id).trials.push({ d: dayKey(), r }))
  return <section className="panel"><h2>{tr('Goals')}</h2><p>{tr('For therapists and teachers: write a goal, then tally each try during a session.')}</p>
    <form className="row" onSubmit={add}><input id="goal" aria-label={tr('New goal')} placeholder={tr('Asks for “more” with two words')} value={t} maxLength={160} onChange={e => setT(e.target.value)} /><button className="btn go">{tr('Add goal')}</button></form>
    {!kid.goals.length && <p className="empty">{tr('No goals yet. Add one from the child’s plan.')}</p>}
    <ul className="goals">{kid.goals.map(g => { const a = goalScore(g.trials.filter(x => x.d === today)), all = goalScore(g.trials); return <li key={g.id}><h3>{g.text}</h3>
      <div className="row"><button className="btn go" onClick={() => mark(g.id, 'own')}>{tr('On their own')}</button><button className="btn" onClick={() => mark(g.id, 'help')}>{tr('With help')}</button><button className="btn" onClick={() => mark(g.id, 'not')}>{tr('Not yet')}</button><button className="btn" disabled={!g.trials.length} onClick={() => updateKid(k => k.goals.find(x => x.id === g.id).trials.pop())}>{tr('Undo')}</button></div>
      <p><b>{tr('Today:')}</b> {score(a)}<br /><b>{tr('So far:')}</b> {score(all)}</p>
      <Sure ask={tr('Delete this goal and its tallies?')} onYes={() => updateKid(k => { k.goals = k.goals.filter(x => x.id !== g.id) })}>{tr('Delete goal')}</Sure></li> })}</ul></section>
}

const ACTS = { find: 'Find it', match: 'Match', build: 'Make a sentence' }
function Progress() {
  const kid = useKid(), { words, days, acts } = kid.stats, [msg, setMsg] = useState('')
  const top = Object.entries(words).sort((a, b) => b[1] - a[1]), week = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return dayKey(d) })
  const total = week.reduce((n, d) => n + (days[d] || 0), 0)
  const save = async () => { try { await saveFile(`mynah-progress-${dayKey()}.csv`, '\ufeff' + toCSV(kid), 'text/csv'); setMsg(tr('Your spreadsheet file is ready to save.')) } catch { setMsg(tr('The file could not be saved on this device.')) } }
  return <section className="panel"><h2>{kid.name ? tr('Progress for {x}', { x: kid.name }) : tr('Progress')}</h2>
    <dl className="figures"><div><dt>{tr('Words tapped in the last 7 days')}</dt><dd>{total}</dd></div><div><dt>{tr('Different words used, ever')}</dt><dd>{top.length}</dd></div><div><dt>{tr('Days used in the last 7')}</dt><dd>{week.filter(d => days[d]).length}</dd></div></dl>
    <div className="cols"><div><h3>{tr('Activities, all time')}</h3><table><thead><tr><th>{tr('Activity')}</th><th>{tr('First try')}</th><th>{tr('With help')}</th></tr></thead><tbody>{Object.entries(ACTS).map(([id, n]) => { const r = Object.values(acts[id] || {}), s = k => r.reduce((a, x) => a + x[k], 0); return <tr key={id}><td>{tr(n)}</td><td>{s('own')}</td><td>{s('help')}</td></tr> })}</tbody></table></div>
      <div><h3>{tr('Most used words')}</h3>{top.length ? <table><thead><tr><th>{tr('Word')}</th><th>{tr('Times')}</th></tr></thead><tbody>{top.slice(0, 12).map(([id, n]) => <tr key={id}><td>{findWord(kid, id)?.label || tr('Deleted word')}</td><td>{n}</td></tr>)}</tbody></table> : <p>{tr('Words will appear here once the Talk screen is used.')}</p>}</div></div>
    <button className="btn" onClick={save}>{tr('Save as spreadsheet (CSV)')}</button>{msg && <p role="status">{msg}</p>}
    <p>{tr('These counts stay on this device. Tapping counts include adults showing the way.')}</p></section>
}

function Children() {
  const st = useStore(), kid = useKid(), [msg, setMsg] = useState(''), [restore, setRestore] = useState(null)
  const backup = async () => { try { await saveFile(`mynah-backup-${dayKey()}.json`, await makeBackup(), 'application/json'); setMsg(tr('Your backup file is ready. Keep it somewhere safe: it holds photos and recordings.')) } catch { setMsg(tr('The backup could not be saved on this device.')) } }
  const open = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { setRestore(readBackup(await f.text())); setMsg('') } catch (x) { setMsg(tr(x.message)) } }
  const doRestore = async () => { const old = getState().kids.flatMap(kidMedia); for (const [id, v] of Object.entries(restore.media)) await putMedia(id, v); await replaceState(restore.state); old.filter(id => !restore.media[id]).forEach(delMedia); setRestore(null); setMsg(tr('Everything from the backup is back.')) }
  return <><section className="panel"><h2>{tr('Children')}</h2><p>{tr('Each child has their own words, voice, goals and settings.')}</p>
    <div className="kids">{st.kids.map(k => <button key={k.id} aria-pressed={k.id === st.active} onClick={() => update(s => { s.active = k.id })}><Pic icon={k.avatar} /><b>{k.name || tr('My child')}</b></button>)}<button onClick={() => { const k = newKid(''); k.set.lang = kid.set.lang; update(s => { s.kids.push(k); s.active = k.id }) }}><span className="plus">+</span><b>{tr('Add a child')}</b></button></div>
    <label className="field" htmlFor="kid-name"><b>{tr('First name or nickname')}</b><input id="kid-name" value={kid.name} maxLength={30} autoComplete="off" onChange={e => updateKid(k => { k.name = e.target.value })} /></label>
    <fieldset className="field"><legend>{tr('Picture')}</legend><div className="row avatars">{AVATARS.map(a => <button key={a} aria-pressed={a === kid.avatar} aria-label={a.replace(/-/g, ' ')} onClick={() => updateKid(k => { k.avatar = a })}><Pic icon={a} /></button>)}</div></fieldset>
    <fieldset className="field"><legend>{tr('Skin colour of people and hands')}</legend><div className="row avatars">{TONES.map((t, i) => <button key={t} aria-pressed={t === kid.set.tone} aria-label={tr('Skin colour {n}', { n: i + 1 })} onClick={() => updateKid(k => { k.set.tone = t })}><Pic icon="hand-with-fingers-splayed" skin={t} /></button>)}</div></fieldset>
    {st.kids.length > 1 && <Sure ask={tr('Delete {x} and all their words and goals?', { x: kid.name || tr('My child') })} onYes={() => { kidMedia(kid).forEach(delMedia); update(s => { s.kids = s.kids.filter(k => k.id !== kid.id); s.active = s.kids[0].id }) }}>{tr('Delete this child')}</Sure>}</section>
    <section className="panel"><h2>{tr('Backup')}</h2><p>{tr('A child’s voice should never be lost with a device. Save a backup after big changes, and use it to move to another tablet or phone.')}</p><div className="row"><button className="btn go" onClick={backup}>{tr('Save a backup')}</button><label className="btn">{tr('Open a backup')}<input type="file" accept=".json,application/json" onChange={open} /></label></div>
      {restore && <div className="row sure"><b>{tr('Replace everything on this device with this backup? Children in it: {n}', { n: restore.state.kids.length })}</b><button className="btn danger" onClick={doRestore}>{tr('Replace')}</button><button className="btn" onClick={() => setRestore(null)}>{tr('Cancel')}</button></div>}{msg && <p role="status">{msg}</p>}</section>
    <section className="panel"><h2>{tr('Erase')}</h2><p>{tr('Removes every child, photo, recording and tally from this device.')}</p><Sure ask={tr('Erase everything?')} onYes={async () => { getState().kids.flatMap(kidMedia).forEach(delMedia); await replaceState(newState()); relock() }}>{tr('Erase all data')}</Sure></section></>
}

const Guide = () => useKid().set.lang === 'ta' ? <GuideTa /> : <><section className="panel prose"><h2>How to help a child use Mynah</h2>
  <h3>Show, do not test</h3><p>Tap the words yourself while you talk: “<b>go</b> outside”, “<b>more</b> bubbles”. Children learn this language the way they learn any other, by seeing it used around them.</p>
  <h3>Wait</h3><p>After you ask or show something, count slowly to ten. Many children need that long to plan a reply.</p>
  <h3>Every tap means something</h3><p>Answer it as if it was on purpose. Exploring and repeating are how babbling sounds on a talker.</p>
  <h3>Keep it within reach</h3><p>This is the child’s voice. Never take it away as a consequence, and keep it charged and close by.</p>
  <h3>Do not hold back words</h3><p>Start with 12 or 24 main words if the screen feels busy, but there is no test to pass before seeing more. Using pictures to talk does not stop speech from developing.</p>
  <h3>Speech sounds</h3><p>The mouth pictures are simplified and device voices say sounds imperfectly. Record your own model in Words, under Speech sounds. A speech and language therapist can say which sounds to work on.</p>
  <h3>Stay inside the app</h3><p>On iPhone and iPad use Guided Access. On Android use App pinning. Both are in the device settings.</p>
  <p>Mynah supports communication and practice. It does not diagnose or treat any condition and does not replace a therapist. It cannot call for help in an emergency.</p></section>
  <section className="panel prose"><Privacy /></section>
  <section className="panel prose"><h2>Credits</h2><p>Picture symbols: Fluent Emoji, © Microsoft Corporation, MIT licence. Lettering: Lexend and Noto Sans Tamil, SIL Open Font Licence. Place words and Mynah the bird are drawn for this app.</p></section></>

export default function Grownups() {
  const [tab, setTab] = useState('Settings'), kid = useKid(), top = useRef()
  useEffect(() => { top.current.scrollTop = 0 }, [tab])
  const View = { Settings, Words, Goals, Progress, Children, Guide }[tab]
  return <main className="grown" ref={top}><header><h1>{tr('Grown-ups')}</h1><span className="who"><Pic icon={kid.avatar} />{kid.name || tr('My child')}</span></header>
    <nav className="tabs" aria-label={tr('Grown-up pages')}>{TABS.map(t => <button key={t} aria-current={t === tab || undefined} data-page={t} onClick={() => setTab(t)}>{tr(t)}</button>)}</nav><View key={tab === 'Children' ? tab : kid.id} /></main>
}
