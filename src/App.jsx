import { useState, useEffect } from 'react'
import { missions } from './missions'
import { Sky, beep, setSound } from './fx'

const fresh = { name: '', done: [], boss: false }
const load = () => { try { return { ...fresh, ...JSON.parse(localStorage.getItem('quest')) } } catch { return fresh } }
const Photo = ({ small }) => <span className={'photo' + (small ? ' small' : '')}>R<img src="/myphoto.png" alt="Rudra" onError={e => e.target.remove()} /></span>

export default function App() {
  const [s, setS] = useState(load), [view, setView] = useState(s.name ? 'map' : 'welcome')
  const [sound, setS2] = useState(false), [modal, setModal] = useState(''), [name, setName] = useState('')
  const [hits, setHits] = useState([]), [toast, setToast] = useState('')
  const all = s.done.length === 6
  useEffect(() => { try { localStorage.setItem('quest', JSON.stringify(s)) } catch {} }, [s])
  useEffect(() => { setSound(sound, view === 'end') }, [sound, view])
  useEffect(() => { const k = e => e.key === 'Escape' && setModal(''); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  useEffect(() => { const t = setTimeout(() => setToast(''), 4000); return () => clearTimeout(t) }, [toast])
  const go = v => { beep(); setModal(''); setView(v) }
  const win = i => {
    if (!s.done.includes(i)) setS({ ...s, done: [...s.done, i] })
    setToast(s.done.length === 5 && !s.done.includes(i) ? `${s.name}, you are The Legend of 2027!` : `Friendship fragment collected, ${s.name}!`); beep(880, .5); go('map')
  }
  const share = async () => {
    const d = { title: 'Project 2027', text: 'Happy New Year 2027! I finished The Friendship Quest by Rudra.', url: location.href }
    try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.text + ' ' + d.url); setToast('Copied to clipboard') } } catch {}
  }
  const reset = () => { setS(fresh); setHits([]); go('welcome') }
  const next = missions.findIndex((_, i) => !s.done.includes(i))
  const M = typeof view === 'number' && missions[view]
  return <main className={view === 'end' ? 'finale' : ''}>
    <Sky fire={view === 'end'} />
    {view !== 'welcome' && <nav>
      <button onClick={() => setModal('me')}><Photo small /> Rudra</button>
      <button onClick={() => go('map')}>Map</button><span>Fragments {s.done.length}/6</span>
      <button onClick={() => setModal('awards')}>Awards</button>
      {M && <button onClick={() => setModal('hint')}>Hint</button>}
      <button onClick={() => setModal('reset')}>Restart</button>
    </nav>}
    <button className="mute" onClick={() => setS2(!sound)}>{sound ? 'Sound on' : 'Sound off'}</button>

    <section key={view} className="scene">
      {view === 'welcome' && <><h1>Project 2027</h1><h2>The Friendship Quest</h2><Photo /><p><b>RUDRA</b>, creator and your adventure host</p>
        <p className="note">I could have simply sent you a Happy New Year message. But you deserve something a little more interesting. So, I built you a whole adventure.</p>
        <p>Six fragments of happiness have disappeared from our universe. One last mission before the next chapter begins.</p>
        <button className="cta" onClick={() => go('name')}>Accept the mission 🚀</button></>}
      {view === 'name' && <><h2>Welcome, adventurer!</h2><p>Your mission: recover six fragments, then face the monster.</p>
        <input aria-label="Your name" placeholder="Enter your name" maxLength="24" value={name} onChange={e => setName(e.target.value)} />
        <button className="cta" disabled={!name.trim()} onClick={() => { setS({ ...s, name: name.trim() }); go('map') }}>Begin</button></>}
      {view === 'map' && <><h2>Welcome, {s.name}!</h2>
        <p>{all ? (s.boss ? 'The universe is safe.' : 'All fragments found. Face the monster.') : `Next: try the ${missions[next][0]}, or any island.`}</p>
        <div className="map">{missions.map(([t, icon, d], i) => <button key={t} className="island" onClick={() => go(i)}><i>{icon}</i><b>{t}</b><small>{s.done.includes(i) ? '✔ Complete' : d}</small></button>)}</div>
        <button className="cta" disabled={!all} onClick={() => go(s.boss ? 'end' : 'boss')}>{!all ? 'Final destination locked' : s.boss ? 'Replay celebration' : 'Fight the monster'}</button></>}
      {M && (() => { const [t, , , C] = M; return <><h2>{t}</h2><C win={() => win(view)} />{view !== 4 && <button className="skip" onClick={() => win(view)}>Skip ⏭</button>}<button className="link" onClick={() => go('map')}>Back to map</button></> })()}
      {view === 'boss' && <><h2>The Monster of Bad Days</h2><div className="monster" style={{ scale: String(1 - hits.length * .12) }}>👾</div>
        <progress max="5" value={5 - hits.length} aria-label="Monster health" /><p>Overthinking, procrastination and bad luck. Use all five energies, {s.name}.</p>
        <div className="row">{['Confidence', 'Courage', 'Patience', 'Happiness', 'Friendship'].map(e => <button key={e} className={e === ['Confidence', 'Courage', 'Patience', 'Happiness', 'Friendship'].find(x => !hits.includes(x)) ? 'tap' : ''} disabled={hits.includes(e)} onClick={() => { const h = [...hits, e]; setHits(h); beep(300 + h.length * 100); if (h.length === 5) { setS({ ...s, boss: true }); setTimeout(() => setView('end'), 900) } }}>{e}</button>)}</div><button className="skip" onClick={() => { setS({ ...s, boss: true }); go('end') }}>Skip ⏭</button></>}
      {view === 'end' && <><h1>Happy New Year!<br />2027</h1><p>New dreams. New adventures. New memories.</p>
        <p className="note">{s.name}, thank you for being a part of my journey. Whatever 2027 brings, I hope we make it another unforgettable chapter.<br /><br />Leave the bad days behind. Carry the lessons forward.</p>
        <Photo /><p className="sign">With love and best wishes, Rudra ❤️</p><p>Designed & Created by RUDRA</p>
        <div className="row"><button onClick={share}>Share celebration</button><button onClick={() => setModal('reset')}>Restart experience</button></div></>}
    </section>

    {modal && <div className="veil" onClick={() => setModal('')}><div role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
      {modal === 'me' && <><Photo /><p>Hi, I am Rudra. I built this adventure to wish my friends a brilliant 2027.</p></>}
      {modal === 'awards' && <ul>{['The Detective', 'The Dreamer', 'The Genius', 'The Hero', 'The Legend of 2027'].map((a, i) => <li key={a}>{([s.done.includes(0), s.done.includes(2), s.done.includes(4), s.boss, all][i] ? '🏆 ' : '🔒 ') + a}</li>)}</ul>}
      {modal === 'hint' && <><p>{missions[view][4]}</p><button onClick={() => { setModal(''); win(view) }}>Still stuck? Skip mission</button></>}
      {modal === 'reset' && <><p>Erase your name and all progress?</p><button onClick={reset}>Yes, restart</button></>}
      <button autoFocus onClick={() => setModal('')}>Close</button>
    </div></div>}
    {toast && <div className="toast" role="status">{toast}</div>}
  </main>
}
