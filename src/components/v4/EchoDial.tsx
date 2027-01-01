'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import { ConversasMock, EchoIAMock, KanbanMock, PrazosMock, ProcessosMock, RadarMock } from '@/components/mockups/Mockups'
import Horizon from './Horizon'

const STAGES = [
  { name: 'Conversas', text: 'WhatsApp e Instagram no mesmo painel, com um responsável por conversa e etiqueta por área do direito.', Mock: ConversasMock },
  { name: 'Funil', text: 'Cada contato vira um card. Arraste entre etapas até o contrato e veja quanto cada campanha fecha.', Mock: KanbanMock },
  { name: 'Processos', text: 'Do distribuído ao arquivado, com aviso ao cliente pelo WhatsApp sem sair do sistema.', Mock: ProcessosMock },
  { name: 'Prazos', text: 'Publicações dos tribunais com o vencimento em destaque: vencido, a vencer e tratado.', Mock: PrazosMock },
  { name: 'Radar', text: 'Compare comarcas com dados e escolha melhor onde entrar com a causa.', Mock: RadarMock },
  { name: 'Echo IA', text: 'Resumos e rascunhos de manifestação para você revisar e protocolar.', Mock: EchoIAMock },
]

const STEP = 20 // graus entre setores
const SLOTS = 360 / STEP // 18 setores: as 6 etapas se repetem 3 vezes na volta
const ABOVE = 320 // quanto o canvas sobe além da borda do disco
const HEIGHT = 700
const PULSE_MS = 1500

const mod = (a: number, b: number) => ((a % b) + b) % b
const radius = () => Math.min(950, Math.max(430, window.innerWidth * 0.62)) // igual a --R

export default function EchoDial() {
  const [n, setN] = useState(0)
  const [touched, setTouched] = useState(false)
  const nRef = useRef(0)
  const panned = useRef(false)
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const pulse = useRef(-1)
  const rot = useMotionValue(STEP * 2)
  const reduce = useReducedMotion()
  const inView = useInView(root, { amount: 0.25 })

  const draw = useCallback(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = el.clientWidth
    if (el.width !== Math.round(w * dpr)) {
      el.width = Math.round(w * dpr)
      el.height = HEIGHT * dpr
    }
    const R = radius()
    const p = pulse.current
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, HEIGHT)
    ctx.translate(w / 2, ABOVE + R)

    // Ecos: arcos que saem do disco a cada troca de etapa
    if (p >= 0) {
      for (let k = 0; k < 3; k++) {
        const t = p * 1.3 - k * 0.15
        if (t <= 0 || t >= 1) continue
        ctx.beginPath()
        ctx.arc(0, 0, R + t * 260, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5)
        ctx.strokeStyle = `rgba(147,197,253,${0.34 * (1 - t) ** 2})`
        ctx.lineWidth = 2
        ctx.stroke()
      }
    }

    // Régua: traços que viram onda sonora perto do topo
    const r0 = R - 118
    const offset = mod(rot.get(), 1)
    const base = Math.floor(rot.get())
    for (let d = -64; d <= 64; d++) {
      const a = d + offset
      const seed = mod(d - base, 360)
      const wave = 0.35 + 0.65 * Math.abs(Math.sin(seed * 1.7) * Math.cos(seed * 0.61))
      const near = Math.exp(-((a / 7.5) ** 2))
      const ring = p >= 0 ? Math.exp(-(((Math.abs(a) - p * 62) / 5) ** 2)) * (1 - p) : 0
      const len = 7 + wave * (30 * near + 26 * ring)
      const lit = Math.min(1, near + ring)
      const rad = (a * Math.PI) / 180
      const s = Math.sin(rad)
      const c = -Math.cos(rad)
      ctx.beginPath()
      ctx.moveTo(s * r0, c * r0)
      ctx.lineTo(s * (r0 + len), c * (r0 + len))
      ctx.strokeStyle = `rgba(${Math.round(125 + 60 * lit)},${Math.round(160 + 55 * lit)},${Math.round(215 + 40 * lit)},${0.38 + 0.62 * lit})`
      ctx.lineWidth = 2
      ctx.stroke()
    }
  }, [rot])

  const go = useCallback((next: number) => {
    const changed = next !== nRef.current
    nRef.current = next
    setN(next)
    if (reduce) {
      rot.set(-STEP * next)
      return
    }
    animate(rot, -STEP * next, { type: 'spring', stiffness: 70, damping: 17 })
    if (changed) {
      animate(0, 1, {
        duration: PULSE_MS / 1000,
        ease: 'easeOut',
        onUpdate: (v) => { pulse.current = v; draw() },
        onComplete: () => { pulse.current = -1; draw() },
      })
    }
  }, [draw, reduce, rot])

  const pick = (next: number) => {
    setTouched(true)
    go(next)
  }

  // Desenho e entrada: o disco gira até a primeira etapa
  useEffect(() => {
    draw()
    const off = rot.on('change', draw)
    window.addEventListener('resize', draw)
    if (reduce) rot.set(-STEP * nRef.current)
    else animate(rot, -STEP * nRef.current, { duration: 1.5, ease: [0.16, 1, 0.3, 1] })
    return () => {
      off()
      window.removeEventListener('resize', draw)
    }
  }, [draw, reduce, rot])

  // Uma única volta automática; qualquer interação encerra.
  useEffect(() => {
    if (touched || reduce || !inView || n >= STAGES.length) return
    const id = setTimeout(() => go(nRef.current + 1), 4500)
    return () => clearTimeout(id)
  }, [n, touched, reduce, inView, go])

  const active = mod(n, STAGES.length)
  const arrow = 'shrink-0 w-11 h-11 rounded-full flex items-center justify-center border border-[#dbe8ff]/30 hover:border-[#dbe8ff]/80 transition-colors'

  return (
    <div
      id="recursos"
      ref={root}
      role="group"
      aria-label="Recursos do EchoChat"
      className="relative mt-20 sm:mt-24 pb-16 sm:pb-24"
      onFocus={() => setTouched(true)}
    >
      <Horizon />
      <canvas ref={canvas} aria-hidden className="absolute left-0 w-full pointer-events-none" style={{ top: -ABOVE, height: HEIGHT }} />

      {/* Setores: clique, ou arraste para girar. Teclado usa as setas abaixo. */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[420px] overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={() => { panned.current = false }}
        onPanStart={() => { panned.current = true; setTouched(true); rot.stop() }}
        onPan={(_, i) => rot.set(rot.get() + (i.delta.x / radius()) * 57.3)}
        onPanEnd={(_, i) => go(Math.round(-(rot.get() + i.velocity.x * 0.008) / STEP))}
      >
        <motion.div className="absolute left-1/2 w-0 h-0" style={{ top: 'var(--R)', rotate: rot }}>
          {Array.from({ length: SLOTS }, (_, i) => {
            const on = i === mod(n, SLOTS)
            return (
              <button
                key={i}
                tabIndex={-1}
                onClick={() => {
                  if (panned.current) return
                  pick(nRef.current + mod(i - nRef.current + SLOTS / 2, SLOTS) - SLOTS / 2)
                }}
                className="display absolute w-36 -ml-[72px] h-12 text-lg sm:text-2xl transition-colors duration-300 hover:text-white"
                style={{ transformOrigin: '50% 0', transform: `rotate(${i * STEP}deg) translateY(calc(var(--R) * -1 + 18px))`, color: on ? '#fff' : '#8fa9d8' }}
              >
                {STAGES[i % STAGES.length].name}
              </button>
            )
          })}
        </motion.div>
      </motion.div>

      <div className="relative pointer-events-none pt-[150px]">
        <div className="mx-auto max-w-[620px] px-4 flex items-center justify-between gap-3 sm:gap-6">
          <button className={`${arrow} pointer-events-auto`} onClick={() => pick(nRef.current - 1)} aria-label="Recurso anterior">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div className="grid text-center" aria-live={touched ? 'polite' : 'off'}>
            {STAGES.map((s, i) => (
              <p
                key={s.name}
                className="col-start-1 row-start-1 self-center text-[15px] sm:text-base leading-relaxed text-[#dbe8ff] transition-opacity duration-300"
                style={{ opacity: i === active ? 1 : 0, visibility: i === active ? 'visible' : 'hidden' }}
              >
                <span className="sr-only">{s.name}: </span>{s.text}
              </p>
            ))}
          </div>
          <button className={`${arrow} pointer-events-auto`} onClick={() => pick(nRef.current + 1)} aria-label="Próximo recurso">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <div className="mt-8 mx-auto w-full max-w-[832px] px-4 grid" aria-hidden>
          {STAGES.map(({ name, Mock }, i) => (
            <div
              key={name}
              className="col-start-1 row-start-1 min-w-0 transition-opacity duration-500"
              style={{ opacity: i === active ? 1 : 0, visibility: i === active ? 'visible' : 'hidden' }}
            >
              <Mock />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
