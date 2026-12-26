import { useEffect, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import { tr } from './lang.js'

// Lets the web version be installed like any app. Hidden inside the store apps,
// once installed, and when the page is shown inside another page.
let offer = null
const heard = new Set(), tell = () => heard.forEach(f => f({}))
addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; tell() })
addEventListener('appinstalled', () => { offer = null; tell() })
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

export default function Install() {
  const [, redraw] = useState()
  useEffect(() => { heard.add(redraw); return () => heard.delete(redraw) }, [])
  if (Capacitor.isNativePlatform() || self !== top || matchMedia('(display-mode: standalone)').matches || navigator.standalone || !(offer || ios)) return null
  return <section className="panel install"><h2>{tr('Install the app')}</h2>
    {offer ? <><p>{tr('Puts Mynah on this device’s home screen. It opens full screen and works without internet.')}</p>
      <button className="btn go" onClick={() => { const o = offer; offer = null; tell(); o.prompt() }}>{tr('Install')}</button></>
      : <p>{tr('On iPhone and iPad: tap Share, then “Add to Home Screen”. Always open Mynah from that icon, because words saved there are separate from the browser.')}</p>}
  </section>
}
