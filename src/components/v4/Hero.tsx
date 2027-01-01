import { SITE } from '@/lib/config'
import EchoDial from './EchoDial'

export function Hero4() {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: 'var(--night)' }}>
      <div className="relative z-10 px-4 pt-28 sm:pt-32 text-center">
        <h1 className="mx-auto max-w-[19ch] sm:max-w-[24ch]" style={{ fontSize: 'clamp(2.35rem, 5vw, 4.5rem)', lineHeight: 1.02 }}>
          CRM para advogados: atenda no WhatsApp e não perca prazos.
        </h1>
        <p className="mt-5 mx-auto max-w-[56ch] text-base sm:text-lg leading-relaxed text-[#b9cbee]">
          Responda clientes do WhatsApp e Instagram, acompanhe seus processos e receba alerta de cada prazo, tudo em um sistema só.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3 max-w-xs sm:max-w-none mx-auto">
          <a href={SITE.signupUrl} className="btn btn-main">Comece agora</a>
          <a href={SITE.whatsappUrl} className="btn btn-night">Falar conosco</a>
        </div>
        <p className="mt-4 text-sm text-[#b9cbee]">Garantia de 7 dias: não gostou, devolvemos o seu dinheiro.</p>
      </div>
      <EchoDial />
    </section>
  )
}
