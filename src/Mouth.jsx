import { useKid } from './store.js'
const SKIN = { '': '#ffc83d', light: '#f7dece', 'medium-light': '#f3d2a2', medium: '#d5ab88', 'medium-dark': '#af7e57', dark: '#8a5f48' }
// Each shape is a start pose and an end pose, [half-width, opening]; the lips glide between them.
const POSE = {
  pop: [[26, 0], [24, 17]], hum: [[27, 0], [27, 1]], open: [[20, 6], [24, 26]], round: [[9, 8], [13, 13]],
  tip: [[26, 12], [26, 18]], back: [[24, 12], [26, 21]], bite: [[26, 5], [26, 9]], smile: [[36, 5], [37, 8]], tongue: [[27, 7], [28, 11]],
}
const oval = ([w, h], g = 0) => `M${-w - g} 0C${-w * .6 - g} ${-h - g} ${w * .6 + g} ${-h - g} ${w + g} 0C${w * .6 + g} ${h * 1.2 + g} ${-w * .6 - g} ${h * 1.2 + g} ${-w - g} 0Z`
export default function Mouth({ shape, beat }) {
  const { tone, motion } = useKid().set, [a, b] = POSE[shape], still = motion === 'off'
  const Move = ({ g }) => still ? null : <animate attributeName="d" dur="1.6s" repeatCount="3" values={[a, a, b, b, a].map(p => oval(p, g)).join(';')} keyTimes="0;.3;.45;.75;1" />
  return <svg key={shape + beat} className="mouth" viewBox="-70 -60 140 120" aria-hidden="true">
    <defs><clipPath id="mouthclip"><path d={oval(b)}><Move g={0} /></path></clipPath></defs>
    <rect x="-70" y="-60" width="140" height="120" rx="28" fill={SKIN[tone]} />
    <path d="M-12-42q-6 12 3 13 9 4 18 0 9-1 3-13" fill="none" stroke="#0003" strokeWidth="4" strokeLinecap="round" />
    <path d={oval(b, 8)} fill="#d9546b" stroke="#d9546b" strokeWidth="4" strokeLinejoin="round"><Move g={8} /></path>
    <path d={oval(b)} fill="#5a1626" stroke="#8f2c40" strokeWidth="1.5"><Move g={0} /></path>
    <g clipPath="url(#mouthclip)">
      <rect x="-24" y="-30" width="48" height={shape === 'open' ? 18 : 25} rx="4" fill="#fff" />
      {shape === 'tip' && <path className={still ? '' : 'tongue-tip'} d="M-16 30Q-14-2 0-5 14-2 16 30z" fill="#ff8fa0" />}
      {shape === 'back' && <path d="M-24 34q0-16 24-20 24 4 24 20z" fill="#ff8fa0" />}
      {(shape === 'open' || shape === 'pop') && <path d="M-20 34q0-14 20-15 20 1 20 15z" fill="#ff8fa0" />}
      {shape === 'smile' && <rect x="-26" y="1" width="52" height="14" rx="4" fill="#fff" />}
    </g>
    {shape === 'tongue' && <path className={still ? '' : 'tongue-out'} d="M-13 0Q0-5 13 0q2 15-13 15T-13 0z" fill="#ff8fa0" stroke="#e0697d" />}
    {shape === 'bite' && <path d="M-17-4h34v11q-8 3-17 3t-17-3z" fill="#fff" stroke="#d9c9cf" />}
    {['pop', 'open', 'bite', 'smile', 'round', 'back', 'tongue'].includes(shape) && !still && [0, 1, 2].map(i => <circle key={i} className="puff" style={{ '--i': i }} cx={34 + i * 11} cy={6 - i * 5} r={3 + i} fill="#fff" />)}
    {shape === 'hum' && [0, 1].map(i => <path key={i} className={still ? '' : 'buzz'} d={`M${-20 - i * 8}-${20 + i * 3}q-6 6 0 12M${20 + i * 8}-${20 + i * 3}q6 6 0 12`} stroke="#7b4bb3" strokeWidth="3" fill="none" strokeLinecap="round" />)}
  </svg>
}
