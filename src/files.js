import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem'

// Hands a file to the person: the share sheet in the installed apps, a download on the web.
export async function saveFile(name, text, type) {
  if (Capacitor.isNativePlatform()) {
    const { uri } = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 })
    try { await Share.share({ title: name, files: [uri] }) } catch (e) { if (!/cancel/i.test(e?.message || '')) throw e }
    return
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}
// Shrinks a photo to a small square. Redrawing it also strips location data.
export async function shrinkPhoto(file) {
  const url = URL.createObjectURL(file)
  try {
    const im = new Image(); im.src = url; await im.decode()
    const s = Math.min(im.naturalWidth, im.naturalHeight), c = document.createElement('canvas'); c.width = c.height = 360
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 360, 360)
    x.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 0, 0, 360, 360)
    return c.toDataURL('image/jpeg', 0.82)
  } finally { URL.revokeObjectURL(url) }
}
