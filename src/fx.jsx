import { useEffect, useRef } from 'react'
let ac, on = false, loop
export function beep(f = 520, d = .15) {
  if (!on) return
  ac ||= new AudioContext(); ac.resume()
  const o = ac.createOscillator(), g = ac.createGain()
  o.frequency.value = f; g.gain.value = .06
  g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d)
  o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d)
}
export function setSound(v, party) {
  on = v; clearInterval(loop); let i = 0
  const notes = party ? [523, 659, 784, 1046] : [196, 247, 294, 370]
  if (v) loop = setInterval(() => beep(notes[i++ % 4], party ? .4 : 1.4), party ? 280 : 1500)
}
export function Sky({ fire }) {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'); let id, t = 0, p = []
    const draw = () => {
      if (c.width !== innerWidth || c.height !== innerHeight) { c.width = innerWidth; c.height = innerHeight }
      x.clearRect(0, 0, c.width, c.height)
      for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(248,245,255,${.3 + .3 * Math.sin(t / 30 + i)})`; x.fillRect((i * 137) % c.width, (i * 89) % c.height, 2, 2) }
      if (fire && t % 35 === 0) {
        const bx = Math.random() * c.width, by = Math.random() * c.height * .6, h = Math.random() * 360
        for (let i = 0; i < 70; i++) { const a = i / 70 * 6.28, s = 1 + Math.random() * 4; p.push({ x: bx, y: by, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 70, h }) }
        beep(90, .5)
      }
      p = p.filter(q => q.l-- > 0)
      p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .04; x.fillStyle = `hsla(${q.h},95%,70%,${q.l / 70})`; x.fillRect(q.x, q.y, 3, 3) })
      t++; id = requestAnimationFrame(draw)
    }
    draw(); return () => cancelAnimationFrame(id)
  }, [fire])
  return <canvas ref={ref} className="sky" />
}
