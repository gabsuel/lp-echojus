'use client'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/* Demonstração da conexão com o Claude. TODOS os nomes, números e textos são fictícios. */
const SCENES = [
  {
    chip: 'Ver prazos da semana',
    ask: 'Quais prazos vencem esta semana?',
    did: 'Consultou os prazos abertos',
    answer: 'São três. O mais urgente é a manifestação do Marcos Teixeira, que vence em 2 dias úteis. Os outros dois estão com a Dra. Paula.',
    where: 'Publicações e prazos',
  },
  {
    chip: 'Avisar uma cliente',
    ask: 'Avisa a Helena que a audiência dela foi marcada para o dia 24, às 10h.',
    did: 'Preparou a mensagem na conversa da Helena',
    answer: 'Deixei o texto pronto na conversa da Helena Rodrigues. Confira e envie por lá, ou me diga aqui que posso enviar.',
    where: 'Conversas',
  },
  {
    chip: 'Começar uma peça',
    ask: 'Começa a manifestação do processo do Marcos com os documentos que ele mandou.',
    did: 'Leu o processo e guardou o rascunho',
    answer: 'O rascunho está guardado no EchoChat. Marquei dois trechos que dependem da sua revisão antes do protocolo.',
    where: 'Processos',
  },
]

function Deadlines() {
  const rows = [
    ['Manifestação', 'Marcos Teixeira', '2 dias úteis', '#b45309'],
    ['Réplica', 'Helena Rodrigues', '4 dias úteis', '#1d5fe0'],
    ['Juntada de documentos', 'Paulo Andrade', '5 dias úteis', '#1d5fe0'],
  ]
  return (
    <ul>
      {rows.map(([a, b, c, color]) => (
        <li key={a} className="flex items-center justify-between gap-4 py-4 border-b border-[var(--rule)] last:border-0">
          <span><b className="block font-semibold">{a}</b><span className="text-sm text-[var(--ink-2)]">{b}</span></span>
          <span className="text-sm font-semibold text-right" style={{ color }}>{c}</span>
        </li>
      ))}
    </ul>
  )
}

function Draft() {
  return (
    <div className="h-full flex flex-col justify-between gap-8">
      <p className="max-w-[80%] rounded-2xl rounded-bl-md bg-[var(--mist)] px-4 py-3">Doutora, já tem data da audiência?</p>
      <div className="rounded-2xl border-2 border-[var(--echo)] p-4">
        <p>Oi, Helena! Sua audiência foi marcada para o dia 24, às 10h. Chegue 20 minutos antes e leve um documento com foto.</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-sm text-[var(--ink-2)]">Só sai com o seu sim</span>
          <span className="rounded-lg bg-[var(--echo-deep)] text-white text-sm font-semibold px-4 py-2">Enviar</span>
        </div>
      </div>
    </div>
  )
}

function Piece() {
  return (
    <div className="leading-relaxed text-[15px]">
      <p className="text-center font-semibold">Manifestação sobre documentos</p>
      <p className="mt-5">Marcos Teixeira, já qualificado nos autos, vem manifestar-se sobre os documentos juntados pela parte contrária.</p>
      <p className="mt-3">Os comprovantes apresentados não correspondem ao período discutido, <mark className="bg-[#ffe7a8] text-inherit px-0.5">conforme o extrato de março (conferir a folha)</mark>.</p>
      <p className="mt-3">Requer, por isso, <mark className="bg-[#ffe7a8] text-inherit px-0.5">a designação de audiência (confirmar o pedido)</mark>.</p>
    </div>
  )
}

const RESULTS = [Deadlines, Draft, Piece]

export function ClaudeDemo() {
  const [i, setI] = useState(1)
  const reduce = useReducedMotion()
  const s = SCENES[i]
  const Result = RESULTS[i]
  const show = (delay: number) => ({
    initial: reduce ? false as const : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.35 },
  })

  return (
    <section id="claude" className="py-20 sm:py-28" style={{ background: 'var(--ice)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[7fr_5fr] gap-x-12 gap-y-5 lg:items-end">
          <h2 style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.8rem)' }}>Peça ao Claude. Ele faz no EchoChat.</h2>
          <p className="text-lg leading-relaxed text-[#33466e] max-w-[46ch]">
            Conecte sua conta ao Claude, a IA da Anthropic, e trabalhe conversando: ele consulta prazos e processos, prepara mensagens e começa peças com os dados do seu escritório.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Exemplos de pedidos">
          {SCENES.map((x, k) => (
            <button
              key={x.chip}
              onClick={() => setI(k)}
              aria-pressed={k === i}
              className="min-h-11 px-4 rounded-full font-semibold text-[15px] border transition-colors"
              style={k === i ? { background: 'var(--ink)', color: '#fff', borderColor: 'var(--ink)' } : { borderColor: '#8fa9d8' }}
            >
              {x.chip}
            </button>
          ))}
        </div>

        <div key={i} className="mt-6 grid lg:grid-cols-2 lg:min-h-[440px]" aria-live="polite">
          <div className="bg-[var(--night)] text-white p-6 sm:p-9 rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl flex flex-col">
            <p className="font-semibold text-[#b9cbee]">No Claude</p>
            <p className="mt-6 self-end max-w-[88%] rounded-2xl rounded-br-md bg-[#1b3270] px-5 py-3.5 text-lg leading-snug">{s.ask}</p>
            <motion.p {...show(0.45)} className="mt-7 flex items-center gap-2.5 text-[15px] text-[#93c5fd]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 13l4 4L19 7" /></svg>
              {s.did}
            </motion.p>
            <motion.p {...show(0.9)} className="mt-3 text-lg leading-relaxed max-w-[42ch]">{s.answer}</motion.p>
          </div>
          <div className="bg-white p-6 sm:p-9 rounded-b-3xl lg:rounded-bl-none lg:rounded-r-3xl flex flex-col">
            <p className="font-semibold text-[var(--ink-2)]">No EchoChat, em {s.where}</p>
            <motion.div {...show(1.3)} className="mt-6 flex-1"><Result /></motion.div>
          </div>
        </div>
        <p className="mt-5 text-sm text-[#33466e]">Exemplo com dados fictícios. Mensagem para cliente só é enviada depois que você lê e aprova.</p>
      </div>
    </section>
  )
}
