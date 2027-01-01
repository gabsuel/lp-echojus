import Icon from '@/components/v3/Icon'

const wrap = 'max-w-6xl mx-auto px-4 sm:px-6'

const profiles = [
  { t: 'Advogado solo', d: 'Atenda e controle prazos sem equipe de apoio.', items: ['Caixa única de WhatsApp e Instagram', 'Prazos e publicações em destaque', 'Cadastro único por cliente'] },
  { t: 'Banca contenciosa', d: 'Muitos processos, vários advogados, nenhum prazo perdido.', items: ['Responsável por conversa e por publicação', 'Processos por fase com novidades', 'Radar de comarcas e Echo IA'] },
  { t: 'Captação de clientes', d: 'Anúncios que viram contratos, com origem rastreada.', items: ['Funil do lead ao contrato', 'Origem: Instagram, Facebook, orgânico', 'Contrato fechado avisado à Meta, para o anúncio buscar gente parecida'] },
]

export function Profiles4() {
  return (
    <section id="perfis" className="py-20 sm:py-28" >
      <div className={wrap}>
        <h2>Do solo à banca, no seu ritmo.</h2>
        <div className="mt-10 sm:mt-14">
          {profiles.map((p) => (
            <div key={p.t} className="grid md:grid-cols-[5fr_6fr] gap-x-10 gap-y-5 py-8 sm:py-10 border-t border-[var(--rule)]">
              <div>
                <h3 className="text-3xl sm:text-4xl leading-tight">{p.t}</h3>
                <p className="mt-2 text-[var(--ink-2)] max-w-[40ch]">{p.d}</p>
              </div>
              <ul className="space-y-3 md:pt-2">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 sm:text-lg">
                    <Icon name="check" size={20} className="mt-1 shrink-0 text-[var(--echo-deep)]" />{it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const rows: [string, string, string, string][] = [
  ['WhatsApp e Instagram', 'Não tem', 'Parcial', 'Caixa única de atendimento'],
  ['Funil até o contrato', 'Planilha à mão', 'Parcial', 'Cards com origem do lead'],
  ['Prazos e publicações', 'Anotados à mão', 'Parcial', 'Alerta de vencimento'],
  ['Processos por fase', 'Manual', 'Básico', 'Com novidades em destaque'],
  ['Cliente, conversa e processo', 'Separados', 'Separados', 'Um cadastro só'],
  ['Implantação', 'Por conta própria', 'Varia', 'Assistida pela equipe'],
]

/* No celular o critério ocupa a linha inteira acima das três colunas: sem rolagem lateral. */
const grid = 'grid grid-cols-[1fr_1fr_1.25fr] md:grid-cols-[1.5fr_1fr_1fr_1.5fr]'
const echoCol = 'bg-[var(--echo-deep)] text-white font-semibold px-3 sm:px-6'

export function Compare4() {
  return (
    <section id="comparativo" className="py-20 sm:py-28">
      <div className={wrap}>
        <h2 className="max-w-[18ch]">Planilha, sistema genérico ou EchoChat.</h2>
        <div role="table" aria-label="Comparativo" className="mt-10 sm:mt-14 text-sm sm:text-base">
          <div role="row" className={`${grid} font-semibold`}>
            <span role="columnheader" className="max-md:sr-only py-4 self-end">Critério</span>
            <span role="columnheader" className="py-4 pr-2 self-end">Planilhas</span>
            <span role="columnheader" className="py-4 pr-2 self-end">Sistema genérico</span>
            <span role="columnheader" className={`${echoCol} display text-lg sm:text-2xl py-4 rounded-t-2xl self-stretch flex items-end`}>EchoChat</span>
          </div>
          {rows.map(([q, a, b, c], i) => (
            <div role="row" key={q} className={`${grid} border-t border-[var(--rule)]`}>
              <span role="rowheader" className="max-md:col-span-2 font-semibold pt-4 md:py-5 pr-3">{q}</span>
              <span aria-hidden className={`${echoCol} md:hidden`} />
              <span role="cell" className="pt-1 pb-4 md:py-5 pr-2 text-[var(--ink-2)]">{a}</span>
              <span role="cell" className="pt-1 pb-4 md:py-5 pr-2 text-[var(--ink-2)]">{b}</span>
              <span role="cell" className={`${echoCol} pt-1 pb-4 md:py-5 ${i === rows.length - 1 ? 'rounded-b-2xl' : ''}`}>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
