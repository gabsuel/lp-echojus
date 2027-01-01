/** Disco de luz usado no hero e no fechamento. O tamanho vem de --R. */
export default function Horizon() {
  return (
    <div aria-hidden>
      <div className="horizon"><i /></div>
      <div className="flare" />
    </div>
  )
}
