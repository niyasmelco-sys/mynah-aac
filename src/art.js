// Hand-drawn symbols for ideas an emoji cannot show. 32x32. A yellow ball and a teal box
// act out the place words; classes starting "m-" move only when the symbol is "live".
const box = (x = 8, y = 13, w = 16, h = 14) => `<path d="M${x} ${y}h${w}v${h - 2}a2 2 0 0 1-2 2H${x + 2}a2 2 0 0 1-2-2z" fill="#12908e"/><path d="M${x} ${y}h${w}v3H${x}z" fill="#0b6d6f"/>`
const ball = (x, y, r = 5, c = '') => `<g class="${c}"><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc21f"/><path d="M${x - r * .55} ${y - r * .25}a${r * .6} ${r * .6} 0 0 1 ${r * .6}-${r * .5}" stroke="#fff3c4" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>`
const arrow = (d, c = '#d6336c', cls = '') => `<path class="${cls}" d="${d}" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
const hand = (x, y, flip = 1, c = '') => `<g transform="translate(${x} ${y}) scale(${flip} 1)"><g class="${c}"><path d="M0 4h7c2-3 5-4 7-3 1.2.6.6 2-.6 2.5L11 5l5 .2c1.8.2 1.8 2.6 0 2.8H9.5L7 10H0z" fill="var(--skin,#ffc83d)"/><path d="M-4 3h5v8h-5z" fill="#7b4bb3"/></g></g>`
const kid = (x, y, c = '#7b4bb3', s = 1, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}"><path d="M-6 16v-5a6 6 0 0 1 12 0v5z" fill="${c}"/><circle r="5.2" fill="var(--skin,#ffc83d)"/><circle cx="-1.9" cy="-.3" r=".8" fill="#3b2430"/><circle cx="1.9" cy="-.3" r=".8" fill="#3b2430"/><path d="M-1.8 2q1.8 1.5 3.6 0" stroke="#3b2430" stroke-width=".9" fill="none" stroke-linecap="round"/></g></g>`
const word = (t, size = 12) => `<rect x="4" y="8" width="24" height="16" rx="4" fill="#fff" stroke="#3b2430" stroke-width="1.5"/><text x="16" y="20.5" text-anchor="middle" font-size="${size}" font-weight="700" fill="#3b2430" font-family="Lexend Variable,Noto Sans Tamil Variable,sans-serif">${t}</text>`

export const ART = {
  want: kid(9, 9) + hand(13, 16, 1, 'm-reach') + ball(27, 10, 4),
  need: kid(9, 9) + hand(13, 16, 1, 'm-reach') + `<g class="m-pulse"><path d="M26 4v8" stroke="#d6336c" stroke-width="3.5" stroke-linecap="round"/><circle cx="26" cy="17" r="2" fill="#d6336c"/></g>`,
  have: kid(16, 8) + ball(16, 21, 5, 'm-pulse') + hand(4, 20) + hand(28, 20, -1),
  more: ball(9, 22) + ball(20, 22) + ball(14.5, 12.5, 5, 'm-drop') + arrow('M26 5v8M22 9h8', '#2b8a3e', 'm-pulse'),
  go: `<circle cx="16" cy="16" r="13" fill="#2f9e44"/><g class="m-right">${arrow('M9 16h13M16.5 10l6 6-6 6', '#fff')}</g>`,
  help: kid(22, 11, '#12908e') + kid(8, 15, '#7b4bb3', .8) + `<path class="m-pulse" d="M11 21L18 20" stroke="var(--skin,#ffc83d)" stroke-width="3.5" stroke-linecap="round"/>`,
  yes: `<circle cx="16" cy="16" r="13" fill="#2f9e44"/><g class="m-nod">${arrow('M9.5 16.5l4.5 4.5 9-10', '#fff')}</g>`,
  no: `<circle cx="16" cy="16" r="13" fill="#d9363e"/><g class="m-shake">${arrow('M11 11l10 10M21 11L11 21', '#fff')}</g>`,
  dont: kid(16, 10, '#7b4bb3', 1, 'm-shake') + `<circle cx="16" cy="16" r="13" stroke="#d9363e" stroke-width="3" fill="none"/>` + arrow('M7 7l18 18', '#d9363e'),
  finished: `<path d="M4 16a12 12 0 0 0 24 0z" fill="#fff" stroke="#b9a8b2" stroke-width="1.5"/><g class="m-gone">${ball(12, 13, 3.5)}${ball(20, 13, 3.5)}</g>` + arrow('M10 7l4 4 8-8', '#2f9e44', 'm-draw'),
  come: kid(8, 9, '#12908e') + `<g class="m-left">${kid(24, 9)}</g>` + arrow('M20 27h-8M15 24l-3 3 3 3', '#d6336c'),
  open: `<rect x="7" y="4" width="18" height="24" rx="1.5" fill="#4b2e3d"/><rect x="9" y="6" width="14" height="22" fill="#ffe08a"/><g class="m-door"><path d="M9 6l9 3v21l-9-2z" fill="#c4713a"/><circle cx="15.5" cy="19" r="1.2" fill="#ffe08a"/></g>`,
  up: ball(9, 20, 5, 'm-up') + arrow('M22 26V7M15.5 13L22 6.5 28.5 13'),
  down: ball(9, 10, 5, 'm-down') + arrow('M22 6v19M15.5 19l6.5 6.5 6.5-6.5'),
  in: ball(16, 13, 5, 'm-in') + box(),
  out: box(3, 13) + ball(25, 9, 5, 'm-out') + arrow('M12 9q4-5 7-3', '#d6336c'),
  on: box(6, 15, 20, 12) + ball(16, 10, 5, 'm-drop'),
  off: box(3, 11, 15, 16) + ball(25, 22, 5, 'm-off') + arrow('M15 6q7-1 9 6', '#d6336c'),
  under: `<path d="M4 9h24v3H4zM6 12h3v16H6zM23 12h3v16h-3z" fill="#12908e"/>` + ball(16, 23, 5, 'm-slide'),
  put: box(12, 17, 17, 11) + `<g class="m-putdown">${ball(20, 11, 4)}${hand(5, 4)}</g>`,
  big: ball(17, 16, 12.5, 'm-big') + ball(4, 26, 2.5),
  little: ball(16, 21, 4, 'm-small') + `<path d="M4 26h24" stroke="#b9a8b2" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="13.5" r="12" stroke="#b9a8b2" stroke-width="1.3" stroke-dasharray="2.5 3" fill="none"/>`,
  turn: kid(16, 12, '#7b4bb3', 1.1, 'm-pulse') + arrow('M4 13a12.5 12.5 0 0 1 22-6M27 2v6h-6', '#d6336c'),
  my: kid(16, 9) + `<path class="m-pulse" d="M10 22h9" stroke="var(--skin,#ffc83d)" stroke-width="4" stroke-linecap="round"/>`,
  where: box(2, 17, 11, 11) + box(19, 17, 11, 11) + `<g class="m-shake">${arrow('M12 7a4 4 0 1 1 5.5 3.7q-1.5.8-1.5 2.3', '#7b4bb3')}<circle cx="16" cy="18" r="1.9" fill="#7b4bb3"/></g>`,
  it: ball(16, 21, 6, 'm-pulse') + arrow('M16 3v8M12.5 7.5L16 11l3.5-3.5'),
  this: ball(23, 21, 6, 'm-pulse') + hand(5, 16),
  that: ball(27, 9, 3.5, 'm-pulse') + hand(5, 19) + arrow('M18 17l4-4', '#d6336c'),
  get: `<g class="m-left">${ball(24, 17, 5)}</g>` + hand(6, 12) + arrow('M27 6H15M19 2l-4 4 4 4'),
  give: `<g class="m-right">${ball(20, 16, 4.5)}${hand(5, 15)}</g>` + arrow('M16 6h11M23 2l4 4-4 4'),
  feel: kid(16, 9, '#7b4bb3') + `<path d="M16 25l-3.5-3.5a2.3 2.3 0 0 1 3.5-3 2.3 2.3 0 0 1 3.5 3z" fill="#ff6b8b"/>`,
  tummy: `<path d="M7 30V14a9 9 0 0 1 18 0v16z" fill="var(--skin,#ffc83d)"/><path d="M7 14a9 9 0 0 1 18 0v2H7z" fill="#7b4bb3"/><circle cx="16" cy="23" r="1.2" fill="#8a5a2b"/>`,
  again: arrow('M25 10a11 11 0 1 0 2 8M27 4v7h-7', '#12908e'),
  same: ball(9, 13, 6) + ball(23, 13, 6) + `<g class="m-pulse">${arrow('M12 24h8M12 28h8', '#2f9e44')}</g>`,
  different: ball(9, 13, 6) + `<rect class="m-shake" x="17" y="7" width="12" height="12" rx="2" fill="#12908e"/>` + arrow('M11 24h10M11 28h10M19 21l-6 10', '#d9363e'),
  we: kid(8, 11, '#12908e') + kid(24, 11, '#d6336c') + kid(16, 14, '#7b4bb3', 1.05, 'm-pulse'),
  who: kid(8, 14, '#12908e', .9) + kid(24, 14, '#d6336c', .9) + `<g class="m-shake">${arrow('M12 6a4 4 0 1 1 5.5 3.7q-1.5.8-1.5 2.3', '#7b4bb3')}<circle cx="16" cy="17" r="1.9" fill="#7b4bb3"/></g>`,
  they: kid(9, 10, '#12908e') + kid(23, 10, '#d6336c'),
  with: kid(10, 10, '#12908e') + kid(22, 10) + `<path class="m-pulse" d="M14 22h4" stroke="var(--skin,#ffc83d)" stroke-width="3.5" stroke-linecap="round"/>`,
  thanks: kid(16, 9, '#7b4bb3', 1, 'm-nod') + `<path d="M12 21l5-1" stroke="var(--skin,#ffc83d)" stroke-width="3.5" stroke-linecap="round"/>`,
  'word-the': word('the'), 'word-a': word('a'), 'word-the-ta': word('அந்த', 9), 'word-a-ta': word('ஒரு', 9), 'word-abc-ta': word('அ ஆ', 10),
  family: kid(7, 9, '#12908e', .95) + kid(25, 9, '#d6336c', .95) + kid(16, 17, '#f08c00', .8, 'm-pulse'),
  friend: kid(9, 9, '#12908e') + kid(23, 9, '#f08c00') + `<path class="m-pulse" d="M13 22h6" stroke="var(--skin,#ffc83d)" stroke-width="3.5" stroke-linecap="round"/>`,
  pyjamas: `<path d="M9 3l5 2h4l5-2 5 8-4 2-2-2v7H10v-7l-2 2-4-2z" fill="#7ea6f0"/><path d="M10 19h12l1 10h-5l-2-7-2 7H9z" fill="#5b84d8"/><path d="M16 6v11" stroke="#fff" stroke-width="1"/><path d="M12 9l.6 1.3 1.4.1-1 1 .3 1.4-1.3-.7-1.3.7.3-1.4-1-1 1.4-.1zM20 9l.6 1.3 1.4.1-1 1 .3 1.4-1.3-.7-1.3.7.3-1.4-1-1 1.4-.1z" fill="#ffe36e"/>`,
  tail: `<path d="M2 29c0-10 6-14 13-13l3 13z" fill="#d18b47"/><g class="m-shake"><path d="M13 19c7 0 12-4 12-13" stroke="#d18b47" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M25 8V5.5" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`,
  idli: `<ellipse cx="16" cy="23" rx="14" ry="5" fill="#2f9e44"/><g class="m-drop"><ellipse cx="10" cy="20" rx="7" ry="4.5" fill="#fff" stroke="#d9ccd3"/><ellipse cx="22" cy="20" rx="7" ry="4.5" fill="#fff" stroke="#d9ccd3"/><ellipse cx="16" cy="14.5" rx="7" ry="4.5" fill="#fff" stroke="#d9ccd3"/></g>`,
  dosa: `<ellipse cx="16" cy="24" rx="14" ry="4.5" fill="#2f9e44"/><g class="m-pulse"><path d="M4 21L24 7q5 1 5 6L9 25q-5 1-5-4z" fill="#e09a3e"/><path d="M24 7q-2 4 5 6" fill="none" stroke="#a8651b" stroke-width="1.5"/><path d="M9 20l11-8M12 22l10-7" stroke="#c47a26" stroke-width="1.3" stroke-linecap="round"/></g><circle cx="25" cy="22" r="3" fill="#fff"/>`,
  bowl: `<ellipse cx="16" cy="14" rx="11" ry="3.5" fill="#3b8fd6"/><path d="M5 14c0 2 5 3.5 11 3.5S27 16 27 14l3 11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#d6336c"/><path d="M13 23a1.5 1.5 0 1 1 1-2.5h4a1.5 1.5 0 1 1 1 2.5 1.5 1.5 0 1 1-1.5.5h-3A1.5 1.5 0 1 1 13 23z" fill="#fff"/><path class="m-drop" d="M16 3q3 4 0 6-3-2 0-6z" fill="#3b8fd6"/>`,
}

// Colours: one plain splash of paint, always the same shape, so only the colour differs.
const PAINT = { red: '#e0202b', blue: '#1f6fe0', yellow: '#ffd91a', green: '#21a544', orange: '#ff8a14', purple: '#7d3fc8', pink: '#ff7fb8', brown: '#7d4a25', black: '#161616', white: '#ffffff', grey: '#8d8d8d' }
for (const [n, c] of Object.entries(PAINT)) ART['c-' + n] = `<g class="m-pulse"><path d="M16 3c4 0 4 3 7 4s6 2 6 6-2 4-2 7 0 7-5 8-4-1-7 0-6 2-9-1-1-6-2-9-2-5 0-8 5-2 7-4 2-3 5-3z" fill="${c}" stroke="currentColor" stroke-opacity="${n === 'white' || n === 'black' ? .6 : .2}" stroke-width="1.2"/></g>`

// Numbers: the numeral above that many dots, in rows of five (rows of ten above ten), for counting.
for (let n = 0; n <= 20; n++) {
  const per = n > 10 ? 10 : 5, gap = n > 10 ? 2.8 : 5, r = n > 10 ? 1.15 : 1.9
  let d = ''
  for (let i = 0; i < n; i++) { const inRow = Math.min(per, n - Math.floor(i / per) * per); d += `<circle cx="${(16 + (i % per - (inRow - 1) / 2) * gap).toFixed(2)}" cy="${(n > 5 ? 24.5 : 26.5) + Math.floor(i / per) * (n > 10 ? 3.4 : 4.7)}" r="${r}" fill="${i % per % 2 ? '#d6336c' : '#12908e'}"/>` }
  ART['n-' + n] = `<text class="m-pulse" x="16" y="19.5" text-anchor="middle" font-size="22" font-weight="750" fill="currentColor" font-family="Lexend Variable,Noto Sans Tamil Variable,sans-serif">${n}</text>${d}`
}
