'use client'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/mockups/Mockups'
import { SITE } from '@/lib/config'

const links = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Claude', href: '#claude' },
  { label: 'Perfis', href: '#perfis' },
  { label: 'Comparativo', href: '#comparativo' },
  { label: 'Planos', href: '#planos' },
  { label: 'Dúvidas', href: '#duvidas' },
]

export function Header4() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300"
      style={{ background: solid || open ? 'var(--night)' : 'transparent' }}
    >
      <div className="h-16 px-4 sm:px-6 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Principal" className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-2 text-sm font-medium text-[#b9cbee] hover:text-white transition-colors">{l.label}</a>
          ))}
        </nav>
        <a href="/" className="flex items-center gap-2" aria-label="EchoChat, início">
          <Logo size={26} />
          <span className="display text-xl">EchoChat</span>
        </a>
        <div className="flex items-center gap-2 justify-self-end">
          <a href={SITE.loginUrl} className="btn btn-sm max-lg:!hidden text-[#dbe8ff] hover:text-white">Entrar</a>
          <a href={SITE.signupUrl} className="btn btn-sm btn-main">Comece agora</a>
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu" className="lg:hidden px-4 pb-5 flex flex-col">
          {[...links, { label: 'Entrar', href: SITE.loginUrl }].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium border-t border-white/10">{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
