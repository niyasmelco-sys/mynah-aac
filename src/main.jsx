import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import { App as Native } from '@capacitor/app'
import { SplashScreen } from '@capacitor/splash-screen'
import '@fontsource-variable/lexend'
import './style.css'
import { load, update, useBroken, useStore, useKid } from './store.js'
import { hush, speak } from './sound.js'
import { Mynah, Pic, relock, useGate } from './ui.jsx'
import Talk from './Talk.jsx'
import Learn from './Learn.jsx'
import Plan from './Plan.jsx'
import Grownups from './Grownups.jsx'

const TABS = [['talk', 'Talk', 'speech-balloon'], ['learn', 'Learn', 'open-book'], ['plan', 'Plan', 'spiral-calendar'], ['grown', 'Grown-ups', 'locked']]

function Welcome({ onStart }) {
  const start = level => { onStart(); update(s => { s.welcomed = true; s.kids.find(k => k.id === s.active).set.level = level }); speak('Hello! Let’s talk.') }
  return <main className="welcome"><Mynah /><h1>Mynah</h1><p>Tap pictures to talk, learn words and practise sounds. How many words to start with?</p>
    <div className="row">{[[1, '12 words', 'Just starting'], [2, '24 words', 'Finding their way'], [3, '48 words', 'Ready for more']].map(([l, a, b]) => <button key={l} className="start" onClick={() => start(l)}><b>{a}</b><span>{b}</span></button>)}</div>
    <small>You can change this at any time in Grown-ups. Everything stays on this device.</small></main>
}

function Root() {
  const st = useStore(), { set } = useKid(), broken = useBroken(), [tab, setTab] = useState('talk'), [folder, setFolder] = useState('core'), [sentence, setSentence] = useState([]), learnBack = useRef(null), [gate, gateUI] = useGate()
  useEffect(() => { const r = document.documentElement; r.dataset.motion = set.motion; r.dataset.look = set.look }, [set.motion, set.look])
  useEffect(() => { setSentence([]); setFolder('core') }, [st.active])
  const nav = useRef(); nav.current = { tab, folder }
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    // Android's back button steps back inside the app and never drops a child out of it.
    const l = Native.addListener('backButton', () => {
      const close = document.querySelector('.sheet header .btn'), n = nav.current
      if (close) close.click(); else if (learnBack.current) learnBack.current(); else if (n.tab !== 'talk') go('talk'); else setFolder('core')
    })
    SplashScreen.hide().catch(() => {})
    return () => { l.then(x => x.remove()) }
  }, [])
  const go = t => { hush(); if (t !== 'grown') relock(); setTab(t) }
  if (!st.welcomed) return <Welcome onStart={() => setTab('talk')} />
  return <div className={'app at-' + tab}>
    {broken && <p className="warn" role="alert">This device is not saving changes. Free some storage, or leave private browsing.</p>}
    {tab === 'talk' && <Talk {...{ folder, setFolder, sentence, setSentence }} />}
    {tab === 'learn' && <Learn setTitle={learnBack} />}
    {tab === 'plan' && <Plan />}
    {tab === 'grown' && <Grownups />}
    <nav className="tabbar" aria-label="Main">{TABS.map(([id, name, icon]) => <button key={id} data-tab={id} aria-current={id === tab || undefined} onClick={() => id === 'grown' && tab !== 'grown' ? gate(() => go(id)) : id !== tab && go(id)}><Pic icon={icon} />{name}</button>)}</nav>
    {gateUI}
  </div>
}

load().then(() => createRoot(document.getElementById('root')).render(<Root />))
if (import.meta.env.PROD && !Capacitor.isNativePlatform() && isSecureContext) navigator.serviceWorker?.register('./sw.js').catch(() => {})
