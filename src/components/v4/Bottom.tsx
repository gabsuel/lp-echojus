'use client'
import { useState } from 'react'
import { Logo } from '@/components/mockups/Mockups'
import { plans, customPlan } from '@/components/sections/Pricing'
import { faqs } from '@/components/sections/FAQ'
import Icon from '@/components/v3/Icon'
import { SITE } from '@/lib/config'
import Horizon from './Horizon'

const wrap = 'max-w-6xl mx-auto px-4 sm:px-6'

export function Pricing4() {
  return (
    <section id="planos" className="py-20 sm:py-28 text-white" style={{ background: 'var(--night)' }}>
      <div className={wrap}>
        <h2>Do advogado solo à banca.</h2>
        <p className="mt-4 text-lg text-[#b9cbee]">Garantia de 7 dias: se não gostar, devolvemos o seu dinheiro.</p>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:items-center">
          {plans.map((p) => {
            const on = !!p.highlight
            return (
              <div
                key={p.name}
                className={`h-full flex flex-col p-6 rounded-2xl ${on ? 'bg-white text-[var(--ink)] lg:py-10 lg:h-auto lg:self-stretch lg:-my-5' : 'max-lg:bg-[var(--night-2)] lg:px-7'}`}
                style={on ? { boxShadow: '0 0 0 1px #d9e8ff, 0 0 70px 4px rgba(59,130,246,0.6)' } : undefined}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-2xl">{p.name}</h3>
                  {p.badge && <span className="text-xs font-semibold text-[var(--echo-deep)] whitespace-nowrap">{p.badge}</span>}
                </div>
                <p className={`mt-1 text-sm ${on ? 'text-[var(--ink-2)]' : 'text-[#b9cbee]'}`}>{p.description}</p>
                <p className={`mt-7 text-sm h-5 ${on ? 'text-[var(--ink-2)]' : 'text-[#b9cbee]'}`}>{p.from ? 'a partir de' : ''}</p>
                <p className="whitespace-nowrap">
                  <span className="display text-[2.6rem] leading-tight">{p.monthly}</span>
                  <span className="text-sm"> /mês</span>
                </p>
                <ul className="mt-6 mb-8 flex-1 space-y-3 text-[15px]">
                  {p.features.map((f) => (
                    <li key={f.label} className="flex justify-between gap-3">
                      <span>{f.label}</span>
                      {typeof f.value === 'string'
                        ? <b className="font-semibold text-right">{f.value}</b>
                        : <Icon name="check" size={18} className={`mt-0.5 shrink-0 ${on ? 'text-[var(--echo-deep)]' : 'text-[#93c5fd]'}`} />}
                    </li>
                  ))}
                </ul>
                <a href={p.href} className={`btn ${on ? 'btn-main' : 'btn-night'}`}>{p.cta}</a>
              </div>
            )
          })}
        </div>

        <div className="mt-14 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-[#dbe8ff]/20">
          <div>
            <h3 className="text-2xl">{customPlan.name}</h3>
            <p className="mt-1 text-[#b9cbee]">{customPlan.description}</p>
          </div>
          <a href={customPlan.href} className="btn btn-night shrink-0">{customPlan.cta}</a>
        </div>
      </div>
    </section>
  )
}

export function FAQ4() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" className="py-20 sm:py-28">
      <div className={`${wrap} grid lg:grid-cols-[4fr_7fr] gap-x-16 gap-y-10`}>
        <div>
          <h2>O que os advogados perguntam.</h2>
          <p className="mt-5 text-[var(--ink-2)]">
            Não achou a sua? <a href={SITE.whatsappUrl} className="font-semibold underline underline-offset-4 text-[var(--echo-deep)]">Fale com a gente</a>.
          </p>
        </div>
        <div className="border-b border-[var(--rule)]">
          {faqs.slice(0, 6).map((f, i) => {
            const on = open === i
            return (
              <div key={f.q} className="border-t border-[var(--rule)]">
                <h3>
                  <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} aria-controls={`faq-${i}`} className="w-full flex items-center justify-between gap-6 text-left py-5 text-lg sm:text-xl leading-snug">
                    {f.q}
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-[var(--echo-deep)] transition-transform duration-300 motion-reduce:transition-none" style={{ transform: on ? 'rotate(180deg)' : undefined }}><path d="M5 9l7 7 7-7" /></svg>
                  </button>
                </h3>
                <div id={`faq-${i}`} inert={on ? undefined : ('' as unknown as boolean)} className="grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="pb-6 max-w-[65ch] leading-relaxed text-[var(--ink-2)]">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* O disco volta no fim da página: chamada final e rodapé dentro dele. */
export function Closing4() {
  return (
    <div className="relative overflow-hidden text-white pt-44 sm:pt-56" style={{ background: 'var(--night)' }}>
      <div className="relative">
        <Horizon />
        <section className="relative px-4 pt-24 sm:pt-28 pb-20 sm:pb-28 text-center">
          <h2 className="mx-auto max-w-[17ch]" style={{ fontSize: 'clamp(2.3rem, 5vw, 4.5rem)' }}>Seu próximo cliente já está no WhatsApp.</h2>
          <p className="mt-5 mx-auto max-w-[46ch] text-lg text-[#dbe8ff]">Assine hoje. Se em 7 dias você não gostar, devolvemos o seu dinheiro.</p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 max-w-xs sm:max-w-none mx-auto">
            <a href={SITE.signupUrl} className="btn btn-white">Comece agora</a>
            <a href={SITE.whatsappUrl} className="btn btn-night">Falar no WhatsApp</a>
          </div>
        </section>
        <footer className={`${wrap} relative pb-10 text-sm text-[#b9cbee]`}>
          <div className="pt-8 flex flex-col md:flex-row md:items-start justify-between gap-8 border-t border-[#dbe8ff]/20">
            <div>
              <div className="flex items-center gap-2 text-white"><Logo size={26} /><span className="display text-xl">EchoChat</span></div>
              <p className="mt-3 max-w-[44ch]">CRM e gestão processual para advogados: atendimento, prazos e processos em um só lugar.</p>
            </div>
            <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-3">
              <a href="#recursos" className="hover:text-white">Recursos</a>
              <a href="#planos" className="hover:text-white">Planos</a>
              <a href={SITE.loginUrl} className="hover:text-white">Entrar</a>
              <a href={SITE.signupUrl} className="hover:text-white">Assinar agora</a>
              <a href={SITE.whatsappUrl} className="hover:text-white">Falar com vendas</a>
            </nav>
          </div>
          <p className="mt-8">© {new Date().getFullYear()} EchoChat. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  )
}
