import test from 'node:test'
import assert from 'node:assert/strict'
import { FOLDERS, WORDS, SOUNDS, SENTENCES, LEVELS, DEFAULT_STEPS } from '../src/vocab.js'
import * as L from '../src/logic.js'
import icons from '../src/icons.gen.js'
import { ART } from '../src/art.js'

test('every word has a unique id, a kind and a symbol', () => {
  const all = FOLDERS.flatMap(f => f.words), home = FOLDERS.flatMap(f => f.words.filter(w => w.folder === f.id).map(w => w.id))
  assert.ok(all.every(Boolean), 'every =reference points at a real word')
  assert.equal(new Set(home).size, home.length)
  for (const f of FOLDERS) assert.equal(new Set(f.words.map(w => w.id)).size, f.words.length, f.id)
  for (const w of [...all, ...FOLDERS]) assert.ok(w.icon.startsWith('a:') ? ART[w.icon.slice(2)] : icons[w.icon], w.icon)
  for (const id of [...SOUNDS.flatMap(s => s.words), ...DEFAULT_STEPS]) assert.ok(WORDS[id], id)
  for (const x of SENTENCES.flat()) assert.ok(WORDS[x] || FOLDERS.some(f => f.id === x), x)
})
test('a bigger vocabulary or a hidden word never moves a tile', () => {
  const k = L.newKid(), at = l => { k.set.level = l; return L.folderWords(k, 'core').map(w => w?.id) }
  const [a, b, c] = [1, 2, 3].map(at)
  assert.deepEqual([a.length, b.length, c.length], Object.values(LEVELS))
  assert.deepEqual(b.slice(0, 12), a); assert.deepEqual(c.slice(0, 24), b)
  k.hidden = ['want']; const h = at(3); assert.equal(h[1], undefined); assert.equal(h[2], c[2])
})
test('rounds always include the target once, with no lookalikes', () => {
  for (const f of FOLDERS.filter(f => f.words.length >= 6)) for (let i = 0; i < 40; i++) {
    const { target, options } = L.makeRound(f.words, 6, f.words[0].id)
    assert.equal(options.filter(o => o.id === target.id).length, 1); assert.notEqual(target.id, f.words[0].id)
    assert.equal(new Set(options.map(o => o.icon)).size, options.length)
  }
})
test('old or broken saves still open', () => {
  assert.equal(L.migrate(undefined).kids.length, 1)
  const m = L.migrate({ active: 'gone', kids: [{ id: 'a', name: 'Sam', set: { level: 3 } }] })
  assert.equal(m.active, 'a'); assert.equal(m.kids[0].set.level, 3); assert.equal(m.kids[0].set.rate, 0.9)
})
test('backups are checked before use', () => {
  assert.throws(() => L.readBackup('nope')); assert.throws(() => L.readBackup('{"app":"x"}'))
  assert.throws(() => L.readBackup(JSON.stringify({ app: 'mynah', state: { kids: [{ id: '../x' }] } })))
  const s = L.newState(), ok = 'data:image/jpeg;base64,AAAA'
  const r = L.readBackup(JSON.stringify({ app: 'mynah', state: s, media: { p1: ok, p2: 'javascript:alert(1)' } }))
  assert.deepEqual(r.media, { p1: ok }); assert.equal(r.state.kids[0].id, s.kids[0].id)
})
test('spreadsheet cells cannot run as formulas', () => {
  const k = L.newKid(); k.goals = [{ id: 'g', text: '=1+1, "x"', trials: [{ d: '2026-01-01', r: 'own' }, { d: '2026-01-01', r: 'not' }] }]
  assert.match(L.toCSV(k), /"'=1\+1, ""x""",2026-01-01,,1,0,2/)
})
test('Tamil covers every word, folder and sentence of the interface', async () => {
  const { TA, TA_FOLDERS, UI_TA, SOUNDS_TA, SENTENCES_TA } = await import('../src/ta.js'), { readFileSync, readdirSync } = await import('node:fs')
  assert.deepEqual(Object.keys(WORDS).filter(id => !/[\u0B80-\u0BFF]/.test(TA[id]?.label || '')), [])
  assert.deepEqual(Object.keys(TA).filter(id => !WORDS[id]), [])
  assert.deepEqual(FOLDERS.filter(f => !TA_FOLDERS[f.id]).map(f => f.id), [])
  const used = readdirSync('src').filter(f => /jsx?$/.test(f) && f !== 'lang.js').flatMap(f => [...readFileSync('src/' + f, 'utf8').matchAll(/\btr\('([^']+)'/g)].map(m => m[1]))
  assert.deepEqual([...new Set(used)].filter(k => !UI_TA[k]), [])
  for (const [k, v] of Object.entries(UI_TA)) assert.deepEqual((v.match(/\{\w+\}/g) || []).sort(), (k.match(/\{\w+\}/g) || []).sort(), k)
  const sign = { 'அ': 'அ', 'ஆ': 'ஆ', 'இ': 'இ', 'உ': 'உ', 'ஒ': 'ஒ' }
  for (const s of SOUNDS_TA) for (const w of s.words) assert.ok(TA[w].label.includes(sign[s.letter] || s.letter), `${s.letter} is not in ${TA[w].label}`)
  for (const x of SENTENCES_TA.flat()) assert.ok(WORDS[x] || FOLDERS.some(f => f.id === x), x)
})
test('Tamil sentences use Tamil grammar', () => {
  const k = L.newKid(); k.set.lang = 'ta'
  const say = (...ids) => L.arrange(ids.map(i => L.findWord(k, i)), 'ta').map(w => w.label).join(' ')
  assert.equal(say('i', 'want', 'apple'), 'எனக்கு ஆப்பிள் வேண்டும்')
  assert.equal(say('i', 'want', 'eat'), 'எனக்கு சாப்பிட வேண்டும்')
  assert.equal(say('i', 'happy'), 'எனக்கு மகிழ்ச்சி'); assert.equal(say('i', 'come'), 'நான் வா')
  assert.equal(L.arrange([{ label: 'I' }, { label: 'want' }], 'en').length, 2)
  assert.ok(L.folderWords(k, 'family').some(w => w.id === 'chithi')); k.set.lang = 'en'; assert.ok(!L.folderWords(k, 'family').some(w => w.id === 'chithi'))
  assert.notEqual(L.voiceKey(k, 'mum'), L.voiceKey({ set: { lang: 'ta' } }, 'mum'))
})

test('the most natural voice wins, and never an online one by itself', () => {
  const v = (name, lang, localService = true) => ({ name, lang, localService, voiceURI: name })
  const list = [v('Fred', 'en-US'), v('Zoe (Premium)', 'en-US'), v('Samantha', 'en-US'), v('Aria Online (Natural)', 'en-US', false), v('Vani', 'ta-IN'), v('x', 'ta_IN')]
  assert.equal(L.bestVoice(list, 'en').name, 'Zoe (Premium)'); assert.equal(L.bestVoice(list, 'ta').name, 'Vani')
  assert.equal(L.sortVoices(list, 'en').at(-1).name, 'Fred'); assert.ok(L.speaks(list[5], 'ta')); assert.ok(!L.speaks(v('Other', 'tam'), 'ta'))
  assert.equal(L.slowRate(0.9), 0.63); assert.equal(L.slowRate(0.5), 0.5)
})
