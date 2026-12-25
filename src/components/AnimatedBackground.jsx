import { useEffect, useMemo } from 'react'
import { motion, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion'

const rnd = (a, b) => a + Math.random() * (b - a)
const bubbles = [
  { s: 180, l: '6%', t: '18%' }, { s: 90, l: '82%', t: '12%' }, { s: 130, l: '74%', t: '58%' },
  { s: 70, l: '12%', t: '72%' }, { s: 110, l: '45%', t: '88%' },
]

export default function AnimatedBackground() {
  const reduce = useReducedMotion()
  const mx = useSpring(useMotionValue(-500), { stiffness: 80, damping: 20 })
  const my = useSpring(useMotionValue(-500), { stiffness: 80, damping: 20 })
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const wash = useTransform(scrollYProgress, [0, 0.5, 1], [0.45, 0.9, 0.45])

  const particles = useMemo(() => Array.from({ length: 24 }, (_, i) => ({
    left: `${rnd(0, 100)}%`, top: `${rnd(0, 100)}%`, size: rnd(3, 6), alt: i % 2 === 0,
    dx: `${rnd(-70, 70)}px`, dy: `${rnd(-110, 110)}px`, dur: `${rnd(12, 24)}s`, delay: `${rnd(-24, 0)}s`,
  })), [])

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover)').matches) return
    const move = (e) => { mx.set(e.clientX - 250); my.set(e.clientY - 250) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [reduce, mx, my])

  return (
    <div className="fixed inset-0 -z-[1] overflow-hidden bg-canvas" aria-hidden="true">
      <motion.div
        className="absolute -inset-y-[15%] inset-x-0 animate-[gradShift_35s_ease-in-out_infinite] bg-[linear-gradient(125deg,var(--bg-grad-a)_0%,var(--bg-grad-b)_30%,var(--bg-grad-a)_52%,var(--bg-grad-c)_80%,var(--bg-grad-a)_100%)] bg-[length:200%_200%] opacity-90 will-change-[background-position]"
        style={{ y }}
      />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_18%,var(--wash-a),transparent_55%),radial-gradient(ellipse_at_12%_85%,var(--wash-b),transparent_55%)]"
        style={{ opacity: wash }}
      />
      <div className="absolute inset-0 animate-[gridMove_35s_linear_infinite] bg-[linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] bg-[size:64px_64px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />

      <span className="absolute left-[-8vw] top-[-10vh] h-[40vw] w-[40vw] animate-[orb1_32s_ease-in-out_infinite] rounded-full bg-orb-a blur-[90px] will-change-transform" />
      <span className="absolute right-[-6vw] top-[30vh] h-[34vw] w-[34vw] animate-[orb2_38s_ease-in-out_infinite] rounded-full bg-orb-b blur-[90px] will-change-transform" />
      <span className="absolute bottom-[-12vh] left-[32vw] h-[30vw] w-[30vw] animate-[orb3_35s_ease-in-out_infinite] rounded-full bg-orb-c blur-[90px] will-change-transform" />

      {bubbles.map((b, i) => (
        <span
          key={i}
          className="absolute animate-[floatY_8s_ease-in-out_infinite] rounded-full border border-bubble-border bg-bubble-bg backdrop-blur-[4px]"
          style={{ width: b.s, height: b.s, left: b.l, top: b.t, animationDelay: `${-i * 3}s` }}
        />
      ))}

      <span className="pointer-events-none absolute right-[9%] top-[52%] h-[150px] w-[150px] animate-[spin_75s_linear_infinite] rounded-[18px] border-[1.5px] border-shape-border" />
      <span className="pointer-events-none absolute left-[38%] top-[10%] h-[90px] w-[90px] animate-[floatDiagonal_10s_ease-in-out_infinite] rounded-full border-[10px] border-[rgba(139,147,255,0.12)]" />

      {!reduce && particles.map((p, i) => (
        <span
          key={i}
          className={`absolute animate-[drift_12s_ease-in-out_infinite] rounded-full opacity-50 will-change-[transform,opacity] ${p.alt ? 'bg-accent-2' : 'bg-accent'}`}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, '--dx': p.dx, '--dy': p.dy, animationDuration: p.dur, animationDelay: p.delay }}
        />
      ))}
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute left-0 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(139,147,255,0.16),transparent_65%)]"
          style={{ x: mx, y: my }}
        />
      )}
    </div>
  )
}
