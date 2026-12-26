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
  assert.equal(m.active, 'a'); assert.equal(m.kids[0].set.level, 3); assert.equal(m.kids[0].set.rate, 0.85)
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
