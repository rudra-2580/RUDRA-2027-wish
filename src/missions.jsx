import { useState, useRef, useEffect } from 'react'
import { quiz, predictions, stars, years, hidden } from './data'
import { beep } from './fx'

function Detective({ win }) {
  const [seen, set] = useState({}), [code, setCode] = useState(''), [msg, setMsg] = useState('')
  const clues = { 'Old photograph': 'On the back: "The answer is something we keep."', 'Sealed letter': 'I have no voice, but I can make you smile. I have no legs, but I take you back thousands of miles. What am I?', 'Broken clock': 'Re-arrange: RYMOME' }
  const all = Object.keys(seen).length === 3
  return <>
    <p className="step">{all ? 'Next step: type the password and open the drawer.' : 'Next step: inspect all three objects.'}</p>
    <div className="row">{Object.keys(clues).map(k => <button key={k} className={seen[k] ? 'seen' : k === Object.keys(clues).find(c => !seen[c]) ? 'glow tap' : 'glow'} onClick={() => { set({ ...seen, [k]: 1 }); beep() }}>{k}</button>)}</div>
    {Object.keys(seen).map(k => <p className="note" key={k}>{clues[k]}</p>)}
    {all && <div className="row"><input aria-label="Drawer password" value={code} onChange={e => setCode(e.target.value)} /><button className="tap" onClick={() => code.trim().toUpperCase() === 'MEMORY' ? win() : setMsg('The drawer stays shut. Read the letter again.')}>Open drawer</button></div>}
    <p>{msg}</p>
  </>
}
function Portal({ win }) {
  const [y, setY] = useState(2023), [hold, setHold] = useState(false), t = useRef(0)
  const start = () => { t.current = Date.now(); setHold(true) }
  const end = () => { if (hold && y == 2027 && Date.now() - t.current > 1500) win(); setHold(false) }
  return <>
    <p className="step">{y != 2027 ? 'Next step: move the orb to 2027.' : 'Next step: hold the portal for 2 seconds, then release.'}</p>
    <button aria-label="Charge portal" className={'portal' + (hold ? ' charging' : y == 2027 ? ' tap' : '')} style={{ filter: `hue-rotate(${(y - 2023) * 50}deg)` }} onPointerDown={start} onPointerUp={end} onPointerLeave={() => setHold(false)} onKeyDown={e => !e.repeat && e.key === ' ' && start()} onKeyUp={e => e.key === ' ' && end()}>{y}</button>
    <input type="range" min="2023" max="2027" value={y} aria-label="Year" onChange={e => setY(+e.target.value)} />
    <p className="note">{years[y]}</p>
  </>
}
function Galaxy({ win }) {
  const [n, setN] = useState(0), pos = [[15, 30], [70, 15], [88, 60], [50, 85], [12, 70]]
  return <>
    <p className="step">{n < 5 ? `Next step: tap the ${stars[n][0]} star.` : 'A friendship needs people who choose to stay.'}</p>
    <div className="galaxy">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">{n < 5 ? <polyline points={pos.slice(0, n).join(' ')} /> : <path className="heart" d="M50 85C0 52 15 10 50 32C85 10 100 52 50 85Z" />}</svg>
      {n < 5 && stars.map(([s], i) => <button key={s} className={i < n ? 'seen' : i === n ? 'tap' : ''} style={{ left: pos[i][0] + '%', top: pos[i][1] + '%' }} onClick={() => i === n && (setN(n + 1), beep(400 + i * 90))}>★ {s}</button>)}
    </div>
    <p className="note">{n ? stars[n - 1][1] : 'Five stars, one constellation.'}</p>
    {n === 5 && <button className="tap" onClick={win}>Collect fragment</button>}
  </>
}
function Oracle({ win }) {
  const [p, setP] = useState(), [busy, setBusy] = useState(false), timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const pull = () => { setBusy(true); beep(150, .8); timer.current = setTimeout(() => { const k = Object.keys(predictions), c = k[Math.random() * k.length | 0]; setP([c, predictions[c][Math.random() * predictions[c].length | 0]]); setBusy(false) }, 1800) }
  return <>
    <p className="step">{p ? 'Next step: keep your card, or pull again.' : 'Next step: pull the lever.'}</p>
    <div className={'ball' + (busy ? ' shake' : '')}>🔮</div>
    <button className={p ? '' : 'tap'} disabled={busy} onClick={pull}>{busy ? 'Reading the stars…' : 'Pull the lever'}</button>
    {p && !busy && <div className="note"><h3>{p[0]}</h3>{p[1]}<br /><button className="tap" onClick={win}>Collect fragment</button></div>}
  </>
}
function Quiz({ done }) {
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [score, setScore] = useState(0), q = quiz[i]
  if (!q) return <p className="note">You scored {score} of {quiz.length}. <button className="tap" onClick={done}>Next game</button></p>
  return <><h3>{q.q}</h3><div className="row">{q.options.map((o, j) => <button key={o} className={j === 0 ? 'tap' : ''} disabled={pick !== null} onClick={() => { setPick(j); if (j === q.answer) setScore(score + 1) }}>{o}</button>)}</div>
    {pick !== null && <p className="note">{pick === q.answer ? 'Correct! ' : `It was ${q.options[q.answer]}. `}{q.why} <button className="tap" onClick={() => { setI(i + 1); setPick(null) }}>Continue</button></p>}</>
}
function Reaction({ done }) {
  const [s, setS] = useState('idle'), [ms, setMs] = useState(0), timer = useRef(), t = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const tap = () => {
    if (s === 'wait') { clearTimeout(timer.current); setS('early') }
    else if (s === 'gold') { setMs(Math.round(performance.now() - t.current)); setS('result') }
    else { setS('wait'); timer.current = setTimeout(() => { t.current = performance.now(); setS('gold') }, 1500 + Math.random() * 3000) }
  }
  return <><button className={'pad tap ' + s} onPointerDown={tap} onKeyDown={e => !e.repeat && e.key === 'Enter' && tap()}>{{ idle: 'Start. Wait for GOLD!', wait: 'Wait…', gold: 'NOW!', early: 'False start! Tap to retry.', result: `${ms} ms. ${ms < 300 ? 'Lightning!' : 'Chai break reflexes.'}` }[s]}</button>
    {s === 'result' && <button className="tap" onClick={done}>Next game</button>}</>
}
function Memory({ done }) {
  const [cards] = useState(() => [...'🎂🎮🍕📸🎂🎮🍕📸'.match(/./gu)].sort(() => Math.random() - .5))
  const [open, setOpen] = useState([]), [found, setFound] = useState([]), [moves, setMoves] = useState(0)
  const flip = i => {
    if (open.length === 2 || open.includes(i) || found.includes(i)) return
    const o = [...open, i]; setOpen(o)
    if (o.length === 2) { setMoves(moves + 1); setTimeout(() => { if (cards[o[0]] === cards[o[1]]) setFound(f => [...f, ...o]); setOpen([]) }, 700) }
  }
  return <><p>Moves: {moves}</p><div className="cards">{cards.map((c, i) => <button key={i} className={i === cards.findIndex((_, j) => !open.includes(j) && !found.includes(j)) ? 'tap' : ''} onClick={() => flip(i)}>{open.includes(i) || found.includes(i) ? c : '✦'}</button>)}</div>
    {found.length === 8 && <p className="note">Madness officially certified. <button className="tap" onClick={done}>Collect fragment</button></p>}</>
}
function Arena({ win }) {
  const [g, setG] = useState(0), G = [Quiz, Reaction, Memory][g]
  return <><p className="step">Game {g + 1} of 3</p><G done={() => g < 2 ? setG(g + 1) : win()} /><button className="skip" onClick={() => g < 2 ? setG(g + 1) : win()}>Skip ⏭</button></>
}
function Book({ win }) {
  const [m, setM] = useState(0), [f, setF] = useState(new Set()), [note, setNote] = useState(false)
  const text = hidden[m], need = [...text].filter(c => c !== ' ').length, full = f.size === need
  const show = i => i != null && text[i] !== ' ' && setF(s => s.has(+i) ? s : new Set(s).add(+i))
  return <>
    <p className="step">{full ? 'Next step: tap the message.' : 'Next step: sweep across the page to find every letter.'}</p>
    <div className="book" onPointerMove={e => show(document.elementFromPoint(e.clientX, e.clientY)?.dataset.i)}>{[...text].map((c, i) => <span key={i} data-i={i} tabIndex={c === ' ' ? -1 : 0} onFocus={() => show(i)} onClick={() => show(i)} className={f.has(i) ? 'on' : i === [...text].findIndex((x, j) => x !== ' ' && !f.has(j)) ? 'tap' : ''}>{c}</span>)}</div>
    {full && <button className="tap" onClick={() => setNote(true)}>{text}</button>}
    {note && <div className="note">You show up in more good memories than you realise. Thank you for being you. ~ Rudra<br />{m < hidden.length - 1 && <button onClick={() => { setM(m + 1); setF(new Set()); setNote(false) }}>Find another message</button>} <button className="tap" onClick={win}>Collect fragment</button></div>}
  </>
}
export const missions = [
  ['Detective Room', '🔍', 'Three clues, one drawer', Detective, 'Start with the letter. The answer is something you remember.'],
  ['Time Portal', '🌀', 'Travel to 2027', Portal, 'Drag to the far right, then press and hold.'],
  ['Star Galaxy', '✨', 'Draw our constellation', Galaxy, 'The instruction names the next star.'],
  ['Prediction Machine', '🔮', 'Meet your 2027', Oracle, 'The lever is the big button.'],
  ['Battle Arena', '⚔️', 'Three mini-games', Arena, 'In the reaction game, patience wins.'],
  ['Secret Book', '📖', 'Look closer', Book, 'Drag a finger or cursor over every dash.']
]
