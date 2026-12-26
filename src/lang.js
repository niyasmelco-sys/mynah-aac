import { UI_TA } from './ta.js'
import { getKid } from './store.js'

export const LANGS = [['en', 'English'], ['ta', 'தமிழ்']]
export const lang = () => getKid().set.lang
// tr('Find {x}', { x: 'dog' }): interface text in the child's language, English when missing.
export const tr = (s, v = {}) => ((lang() === 'ta' && UI_TA[s]) || s).replace(/\{(\w+)\}/g, (_, k) => v[k])
