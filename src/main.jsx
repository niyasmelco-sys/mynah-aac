import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import { App as Native } from '@capacitor/app'
import { SplashScreen } from '@capacitor/splash-screen'
import '@fontsource-variable/lexend'
import '@fontsource-variable/noto-sans-tamil'
import './style.css'
import { load, update, updateKid, useBroken, useStore, useKid } from './store.js'
import { lang, LANGS, tr } from './lang.js'
import { hasTamilVoice, hush, speak } from './sound.js'
import { Mynah, Pic, relock, useGate } from './ui.jsx'
import { startCounting } from './count.js'
import Install from './install.jsx'
import Talk from './Talk.jsx'
import Learn from './Learn.jsx'
import Plan from './Plan.jsx'
import Grownups from './Grownups.jsx'

const TABS = [['talk', 'Talk', 'speech-balloon'], ['learn', 'Learn', 'open-book'], ['plan', 'Plan', 'spiral-calendar'], ['grown', 'Grown-ups', 'locked']]

function Welcome({ onStart }) {
  const start = level => { onStart(); update(s => { s.welcomed = true; s.kids.find(k => k.id === s.active).set.level = level }); speak(tr('Hello! Let’s talk.')) }
  return <main className="welcome"><div className="row langs">{LANGS.map(([l, n]) => <button key={l} lang={l} aria-pressed={l === lang()} onClick={() => updateKid(k => { k.set.lang = l })}>{n}</button>)}</div><Mynah /><h1>{tr('Mynah')}</h1><p>{tr('Tap pictures to talk, learn words and practise sounds. How many words to start with?')}</p>
    <div className="row">{[[1, 12, tr('Just starting')], [2, 24, tr('Finding their way')], [3, 48, tr('Ready for more')]].map(([l, a, b]) => <button key={l} className="start" onClick={() => start(l)}><b>{tr('{n} words', { n: a })}</b><span>{b}</span></button>)}</div>
    <small>{tr('You can change this at any time in Grown-ups. Everything stays on this device.')}</small><Install /></main>
}

function Root() {
  const st = useStore(), { set } = useKid(), broken = useBroken(), [tab, setTab] = useState('talk'), [folder, setFolder] = useState('core'), [sentence, setSentence] = useState([]), learnBack = useRef(null), [gate, gateUI] = useGate()
  useEffect(() => { const r = document.documentElement; r.dataset.motion = set.motion; r.dataset.look = set.look; r.lang = set.lang }, [set.motion, set.look, set.lang])
  useEffect(() => { if (st.welcomed) startCounting(set.lang) }, [st.welcomed]) // after the language is chosen
  // Tamil voices are missing from some devices: say so instead of staying silent.
  const [mute, setMute] = useState(false)
  useEffect(() => {
    setMute(false); if (set.lang !== 'ta') return
    const t = setTimeout(async () => setMute(!(await hasTamilVoice())), 2500)
    return () => clearTimeout(t)
  }, [set.lang])
  useEffect(() => { setSentence([]); setFolder('core') }, [st.active, set.lang])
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
    {broken && <p className="warn" role="alert">{tr('This device is not saving changes. Free some storage, or leave private browsing.')}</p>}
    {!broken && mute && <p className="warn soft" role="status"><span>{tr('This device has no Tamil voice, so words may be silent. Add one in the device’s text-to-speech settings, or record your own in Words.')}</span><button className="btn" onClick={() => setMute(false)}>{tr('Close')}</button></p>}
    {tab === 'talk' && <Talk {...{ folder, setFolder, sentence, setSentence }} />}
    {tab === 'learn' && <Learn setTitle={learnBack} />}
    {tab === 'plan' && <Plan />}
    {tab === 'grown' && <Grownups />}
    <nav className="tabbar" aria-label={tr('Main')}>{TABS.map(([id, name, icon]) => <button key={id} data-tab={id} aria-current={id === tab || undefined} onClick={() => id === 'grown' && tab !== 'grown' ? gate(() => go(id)) : id !== tab && go(id)}><Pic icon={icon} />{tr(name)}</button>)}</nav>
    {gateUI}
  </div>
}

// Lettering first, because tiles are sized by measuring their words.
const fonts = () => Promise.race([Promise.all([['Lexend Variable', 'a'], ['Noto Sans Tamil Variable', 'அ']].map(([f, x]) => document.fonts.load(`650 20px '${f}'`, x))).catch(() => {}), new Promise(r => setTimeout(r, 1500))])
Promise.all([load(), fonts()]).then(() => createRoot(document.getElementById('root')).render(<Root />))
if (import.meta.env.PROD && !Capacitor.isNativePlatform() && isSecureContext) navigator.serviceWorker?.register('./sw.js').catch(() => {})
