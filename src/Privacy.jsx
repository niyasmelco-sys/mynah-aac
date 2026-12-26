import { counting } from './count.js'

// Keep this in step with public/privacy.html, which the stores link to.
export default function Privacy() {
  return <><h2>Privacy</h2>
    <p>{counting ? 'Mynah collects no personal information.' : 'Mynah collects nothing.'} There are no accounts, adverts, trackers or purchases, and the app does not send a child’s words, photos, recordings or progress to anyone.</p>
    {counting && <p>This web version counts, without names, that the app was opened (at most once a day), its language, and that it was installed. The counting service, GoatCounter, also sees the country and type of device. It uses no cookies. You can turn this off in Settings, Anonymous counting.</p>}
    <p>Everything a child or grown-up enters is kept on this device. It leaves only when a grown-up saves a backup or spreadsheet and chooses where to put it. “Erase all data” in Children removes all of it.</p>
    <p>The camera is used only to add a photo to a word. The microphone is used only while a recording button is on; practice recordings in Learn are never saved.</p>
    <p>Speech comes from the voice engine built into the device or browser. Some voices, mostly in web browsers, work online and send the words to that voice’s provider. Choose a voice stored on the device to avoid this.</p></>
}
