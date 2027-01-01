'use client'
import { motion, useReducedMotion } from 'framer-motion'

/* ───────── Follow-up: a linha do tempo de um lead (fictício) ───────── */
const beats = [
  { when: 'Segunda', who: 'lead', text: 'Oi, vi o anúncio. Quanto custa entrar com a ação?', drop: 0 },
  { when: 'Dia 1', who: 'echo', text: 'Oi, Renata! Conseguiu separar os documentos?', drop: 56 },
  { when: 'Dia 2', who: 'echo', text: 'Posso reservar um horário com a doutora amanhã?', drop: 24 },
  { when: 'Dia 4', who: 'echo', text: 'Seguimos à disposição, Renata. Quer continuar por aqui?', drop: 72 },
  { when: 'Respondeu', who: 'lead', text: 'Desculpa a demora! Pode ser amanhã, sim.', drop: 8 },
]

export function FollowUp() {
  const reduce = useReducedMotion()
  return (
    <section className="py-20 sm:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="max-w-[20ch]">O lead sumiu? O <span className="whitespace-nowrap">follow-up</span> chama de novo.</h2>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-[var(--ink-2)]">
          Você escreve as mensagens e escolhe os dias. O EchoChat envia nos horários do escritório e para assim que a pessoa responde.
        </p>

        <ol className="relative mt-12 sm:mt-16 lg:grid lg:grid-cols-5">
          {/* trilho */}
          <li aria-hidden className="absolute left-[7px] top-2 bottom-2 w-0.5 lg:left-0 lg:right-0 lg:bottom-auto lg:top-[7px] lg:w-auto lg:h-0.5 bg-[var(--rule)]">
            <motion.span
              className="hidden lg:block h-full bg-[var(--echo)] origin-left"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 0.82 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </li>
          {beats.map((b) => {
            const lead = b.who === 'lead'
            return (
              <li key={b.when} className="relative pl-9 pb-8 lg:pl-0 lg:pb-0 lg:pr-4">
                <span className="absolute lg:static left-0 top-1 block w-4 h-4 rounded-full border-[3px]" style={{ borderColor: 'var(--echo)', background: lead ? 'var(--echo)' : '#fff' }} />
                <p className="display text-xl lg:text-2xl lg:mt-4">{b.when}</p>
                <div className="hidden lg:block w-0.5 ml-[7px] mt-3 bg-[var(--rule)]" style={{ height: b.drop }} />
                <p
                  className={`mt-3 rounded-2xl px-4 py-3 leading-snug max-w-sm ${lead ? 'bg-[var(--mist)] rounded-tl-md' : 'bg-[var(--echo-deep)] text-white rounded-tl-md'}`}
                >
                  {b.text}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ───────── Assinaturas: as folhas do fechamento ───────── */
function Sheet({ title, className, signed }: { title: string; className: string; signed?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <div className={`absolute w-[56%] max-w-[300px] aspect-[1/1.38] bg-white text-[var(--ink)] p-5 sm:p-7 flex flex-col rounded-sm ${className}`} style={{ boxShadow: '0 24px 60px -12px rgba(2,8,26,0.7)' }}>
      <p className="display text-lg sm:text-xl leading-tight">{title}</p>
      <div className="mt-5 space-y-2.5" aria-hidden>
        {[100, 94, 98, 62, 0, 100, 90, 48].map((w, i) => <div key={i} className="h-1.5 bg-[#d5dfef]" style={{ width: `${w}%` }} />)}
      </div>
      <div className="mt-auto">
        {signed && (
          <svg viewBox="0 0 200 60" fill="none" className="w-full -mb-2 text-[var(--echo-deep)]" aria-hidden>
            <motion.path
              d="M8 44C22 8 40 4 34 30S22 56 44 36s20-22 22-8-2 20 12 8 12-18 18-8 6 16 18 4 10-26 16-20-10 40 2 32 24-26 32-20 8 12 26 2"
              stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
            />
          </svg>
        )}
        <div className="h-px bg-[var(--ink)]" />
        <p className="mt-1.5 text-xs text-[var(--ink-2)]">Assinatura do cliente</p>
      </div>
    </div>
  )
}

export function Signatures() {
  return (
    <section className="py-20 sm:py-28 text-white overflow-hidden" style={{ background: 'var(--night)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[6fr_5fr] gap-x-16 gap-y-14 items-center">
        <div className="relative h-[390px] sm:h-[560px] max-lg:order-2">
          <Sheet title="Declaração" className="left-[40%] top-0 rotate-[5deg]" />
          <Sheet title="Contrato" className="left-[20%] top-[62px] sm:top-[72px] rotate-[1deg]" />
          <Sheet title="Procuração" className="left-0 top-[116px] sm:top-[136px] -rotate-[3deg]" signed />
        </div>
        <div>
          <h2>Procuração assinada pelo celular, na mesma conversa.</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#b9cbee] max-w-[46ch]">
            Procuração, contrato e declaração saem com os dados do cliente. Você aprova, envia pelo WhatsApp e, com o ZapSign conectado, a assinatura volta sozinha para o painel.
          </p>
          <p className="mt-5 text-lg leading-relaxed max-w-[46ch]">Com tudo assinado, o caso avança no funil.</p>
        </div>
      </div>
    </section>
  )
}

/* ───────── Tribunais com importação de processos (conferir ao ligar novos) ───────── */
const courts = ['TRF1', 'TRF5', 'TJAM', 'TJBA', 'TJCE', 'TJDFT', 'TJMG', 'TJPA', 'TJPB', 'TJPE', 'TJRJ']

export function Courts() {
  return (
    <section className="py-20 sm:py-24 text-white" style={{ background: 'var(--echo-deep)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-lg sm:text-xl max-w-[52ch] leading-relaxed">
          Vincule seu acesso uma vez. O EchoChat importa os processos e traz os andamentos e as intimações destes tribunais:
        </p>
        <h2 className="sr-only">Tribunais conectados</h2>
        <ul className="display mt-8 flex flex-wrap gap-x-[0.45em] gap-y-1 leading-[1.02]" style={{ fontSize: 'clamp(2.9rem, 9.2vw, 7.6rem)' }}>
          {courts.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p className="mt-8 text-white/90 max-w-[62ch]">
          Processos do 1º grau no PJe e, no Amazonas, no PROJUDI. TRF1 e TJDFT também no 2º grau. Novos tribunais estão em construção.
        </p>
      </div>
    </section>
  )
}
