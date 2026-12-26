import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FOLDERS, SENTENCES, SOUNDS, TOPICS, WORDS } from './vocab.js'
import { folderWords, makeRound, shuffle } from './logic.js'
import { countAct, useKid } from './store.js'
import { canRecord, chime, hush, playClip, playMedia, record, sayWord, speak } from './sound.js'
import { Mynah, Pic, Scene, Tile, WordPic } from './ui.jsx'
import Mouth from './Mouth.jsx'

const GAMES = [
  ['meet', 'Meet words', 'Watch, hear and say', 'butterfly'],
  ['find', 'Find it', 'Listen, then tap', 'magnifying-glass-tilted-left'],
  ['match', 'Match', 'Find the same one', 'puzzle-piece'],
  ['build', 'Make a sentence', 'Put words together', 'link'],
  ['sounds', 'Speech sounds', 'Mouth shapes and practice', 'mouth'],
]
const ROUNDS = 5

// Record yourself, hear it back, hear the model. No scores: every try counts.
export function Echo({ onModel }) {
  const [st, setSt] = useState('idle'), [mine, setMine] = useState(null), [msg, setMsg] = useState(''), rec = useRef(), live = useRef(true)
  useEffect(() => { live.current = true; return () => { live.current = false; rec.current?.stop().catch(() => {}) } }, [])
  if (!canRecord()) return null
  const stop = async () => {
    const r = rec.current; if (!r) return
    rec.current = null; setSt('busy')
    try { const wav = await r.stop(); if (!live.current) return; setMine(wav); setSt('idle'); playClip(wav) } catch { if (live.current) { setMsg('That did not record. Try once more.'); setSt('idle') } }
  }
  const start = async () => {
    setMsg(''); setSt('busy')
    try { const r = await record(stop, 5000); if (!live.current) return r.stop().catch(() => {}); rec.current = r; setSt('on') }
    catch { if (live.current) { setMsg('The microphone is off. A grown-up can turn it on in the device settings.'); setSt('idle') } }
  }
  return <div className="echo">
    <button className={'btn mic' + (st === 'on' ? ' on' : '')} disabled={st === 'busy'} onClick={st === 'on' ? stop : start}><Pic icon="studio-microphone" />{st === 'on' ? 'Stop' : 'My turn'}</button>
    {mine && <><button className="btn" onClick={() => playClip(mine)}>Hear me</button><button className="btn" onClick={onModel}>Hear Mynah</button></>}
    {msg && <p role="status">{msg}</p>}
  </div>
}

function Meet({ words }) {
  const [i, setI] = useState(0), [on, setOn] = useState(true), w = words[i % words.length]
  const show = useCallback(async slow => { setOn(false); requestAnimationFrame(() => setOn(true)); await sayWord(w, { slow }) }, [w])
  useEffect(() => { setOn(true); sayWord(w); return hush }, [w])
  return <div className="meet">
    <button className="stage" onClick={() => show()} aria-label={'Play ' + w.label}><Scene w={w} on={on} key={w.id} /><strong>{w.label}</strong></button>
    <div className="row">
      <button className="btn" onClick={() => show()}>Say it</button>
      <button className="btn" onClick={() => show(true)}>Say it slowly</button>
      {w.snd && <button className="btn" onClick={() => speak(w.snd)}>“{w.snd}”</button>}
    </div>
    <Echo key={'e' + w.id} onModel={() => sayWord(w)} />
    <div className="row ends"><button className="btn" onClick={() => setI((i + words.length - 1) % words.length)}>Back</button><span>{i % words.length + 1} of {words.length}</span><button className="btn go" onClick={() => setI((i + 1) % words.length)}>Next</button></div>
  </div>
}

function Done({ again, home }) {
  const { motion } = useKid().set
  useEffect(() => { chime('done'); const t = setTimeout(() => speak('Well done! You finished.'), 700); return () => clearTimeout(t) }, [])
  return <div className="done">{motion === 'full' && [...Array(10)].map((_, i) => <i key={i} className="feather" style={{ '--i': i }} />)}
    <Mynah mood="cheer" /><h2>Well done!</h2><div className="row"><button className="btn go" onClick={again}>Play again</button><button className="btn" onClick={home}>All activities</button></div></div>
}

// Listen-and-find, and picture matching. A wrong tap is never punished: that picture
// rests, and after it the answer glows, so every round ends in success.
function Find({ words, match, home }) {
  const n = useKid().set.choices, [round, setRound] = useState(1), [r, setR] = useState(() => makeRound(words, n)), [off, setOff] = useState([]), [won, setWon] = useState(false), t = useRef()
  const ask = useCallback(() => match ? speak('Find the same one') : speak('Find ' + (r.target.say || r.target.label)), [r, match])
  useEffect(() => { if (round <= ROUNDS) ask(); return () => { clearTimeout(t.current); hush() } }, [ask, round])
  if (round > ROUNDS) return <Done home={home} again={() => { setR(makeRound(words, n)); setOff([]); setWon(false); setRound(1) }} />
  const next = () => { setR(makeRound(words, n, r.target.id)); setOff([]); setWon(false); setRound(round + 1) }
  const pick = async w => {
    if (won || off.includes(w.id)) return
    if (w.id !== r.target.id) { setOff([...off, w.id]); await sayWord(w); return }
    setWon(true); countAct(match ? 'match' : 'find', !off.length); chime()
    t.current = setTimeout(() => { sayWord(r.target); t.current = setTimeout(next, 2600) }, 450)
  }
  return <div className="find">
    <button className="ask" onClick={ask}>{match ? <WordPic w={r.target} /> : <Mynah />}<span>{match ? 'Find the same one' : <>Find <b>{r.target.label}</b></>}</span></button>
    {won ? <Scene w={r.target} /> : <div className={'choices c' + r.options.length}>{r.options.map(w =>
      <Tile key={w.id} w={w} onPick={pick} className={off.includes(w.id) ? 'rest' : off.length && w.id === r.target.id ? 'glow' : ''} aria-disabled={off.includes(w.id) || undefined} />)}</div>}
    <Dots n={round} />
  </div>
}
const Dots = ({ n }) => <p className="dots" aria-label={`Round ${Math.min(n, ROUNDS)} of ${ROUNDS}`}>{[...Array(ROUNDS)].map((_, i) => <i key={i} className={i < n - 1 ? 'full' : i === n - 1 ? 'now' : ''} />)}</p>

const newSentence = kid => {
  const t = SENTENCES[Math.floor(Math.random() * SENTENCES.length)]
  const goal = t.map(x => {
    const list = x !== 'play' && WORDS[x] && !FOLDERS.some(f => f.id === x) ? [WORDS[x]] : folderWords(kid, x).filter(Boolean)
    return list[Math.floor(Math.random() * list.length)] || WORDS.play
  })
  const extra = shuffle(['stop', 'big', 'you', 'up', 'no', 'hot', 'sleep', 'red', 'hat'].map(i => WORDS[i])).filter(w => !goal.some(g => g.id === w.id)).slice(0, goal.length > 2 ? 1 : 2)
  return { goal, bank: shuffle([...goal, ...extra]) }
}
function Build({ home }) {
  const kid = useKid(), [round, setRound] = useState(1), [q, setQ] = useState(() => newSentence(kid)), [at, setAt] = useState(0), [miss, setMiss] = useState(0), [hint, setHint] = useState(false), t = useRef()
  const text = q.goal.map(w => w.say || w.label).join(' ')
  useEffect(() => { if (round <= ROUNDS) speak('Let’s say: ' + text); return () => { clearTimeout(t.current); hush() } }, [q, round])
  const next = () => { setQ(newSentence(kid)); setAt(0); setMiss(0); setHint(false); setRound(round + 1) }
  if (round > ROUNDS) return <Done home={home} again={() => { next(); setRound(1) }} />
  const full = at === q.goal.length
  const pick = w => {
    if (full) return
    if (w.id !== q.goal[at].id) { setMiss(miss + 1); setHint(true); return sayWord(w) }
    setHint(false); setAt(at + 1); sayWord(w)
    if (at + 1 === q.goal.length) { countAct('build', !miss); t.current = setTimeout(async () => { chime(); await speak(text); t.current = setTimeout(next, 1800) }, 900) }
  }
  return <div className="find build">
    <button className="ask" onClick={() => speak(text)}><Mynah /><span>{text}</span></button>
    <div className="slots">{q.goal.map((w, i) => <span key={i} className={'slot k-' + w.kind + (i < at ? ' in' : i === at ? ' now' : '')}><WordPic w={w} /><b>{w.label}</b></span>)}</div>
    {full ? <Scene w={q.goal.at(-1)} /> : <div className="choices c4">{q.bank.map(w => { const used = q.goal.slice(0, at).some(g => g.id === w.id)
      return <Tile key={w.id} w={w} onPick={pick} disabled={used} className={used ? 'rest' : hint && w.id === q.goal[at].id ? 'glow' : ''} /> })}</div>}
    <Dots n={round} />
  </div>
}

function Sounds() {
  const kid = useKid(), [id, setId] = useState('p'), [beat, setBeat] = useState(0), s = SOUNDS.find(x => x.id === id), [w, setW] = useState(null)
  const model = useCallback(async slow => { setBeat(b => b + 1); const r = kid.voices['snd-' + s.id]; if (!(r && (await playMedia(r)))) await speak(s.say, { slow }) }, [s, kid.voices])
  useEffect(() => { setW(null); setBeat(b => b + 1); return hush }, [id])
  const first = w || WORDS[s.words[0]]
  return <div className="sounds">
    <div className="letters" role="group" aria-label="Choose a sound">{SOUNDS.map(x => <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.letter}</button>)}</div>
    <div className="mouthbox"><button className="mouthbtn" onClick={() => model()} aria-label={'Hear the sound ' + s.letter}><Mouth shape={s.mouth} beat={beat} /></button>
      <div><h2>{s.letter}</h2><p>{s.cue}</p><div className="row"><button className="btn go" onClick={() => model()}>Hear it</button><button className="btn" onClick={() => model(true)}>Slowly</button><button className="btn" onClick={() => speak(s.cue)}>How to</button></div></div></div>
    <Echo key={id} onModel={() => (w ? sayWord(first) : model())} />
    <h3>Now in words</h3>
    <div className="choices c4">{s.words.map(x => <Tile key={x} w={WORDS[x]} onPick={x => { setW(x); setBeat(b => b + 1); sayWord(x) }} big={w?.id === x} />)}</div>
  </div>
}

export default function Learn({ setTitle }) {
  const kid = useKid(), [game, setGame] = useState(null), [topic, setTopic] = useState(null)
  const g = GAMES.find(x => x[0] === game), needsTopic = game && !['build', 'sounds'].includes(game)
  const words = useMemo(() => topic ? folderWords(kid, topic).filter(Boolean) : [], [topic, kid.hidden, kid.custom, kid.set.level])
  const home = () => { hush(); setGame(null); setTopic(null) }
  const back = () => { hush(); topic ? setTopic(null) : setGame(null) }
  useEffect(() => { setTitle.current = game ? back : null; return () => { setTitle.current = null } })
  const topics = [...TOPICS, ...(kid.custom.filter(w => w.folder === 'mine').length >= 4 ? ['mine'] : [])].map(t => FOLDERS.find(f => f.id === t))
  return <main className="learn">
    {g ? <header><button className="btn" onClick={back}>Back</button><h1>{g[1]}</h1></header> : <header><h1>Learn</h1></header>}
    {!game && <div className="games">{GAMES.map(([id, name, sub, icon]) => <button key={id} className={'game g-' + id} data-game={id} onClick={() => setGame(id)}><Pic icon={icon} /><b>{name}</b><span>{sub}</span></button>)}</div>}
    {needsTopic && !topic && <div className="topics">{topics.map(f => <button key={f.id} data-topic={f.id} onClick={() => setTopic(f.id)}><Pic icon={f.icon} />{f.name}</button>)}</div>}
    {needsTopic && topic && (words.length < 4 ? <p className="empty">Most words in this folder are hidden. A grown-up can bring them back in Words.</p>
      : game === 'meet' ? <Meet words={words} /> : <Find key={game} words={words} match={game === 'match'} home={home} />)}
    {game === 'build' && <Build home={home} />}
    {game === 'sounds' && <Sounds />}
  </main>
}
