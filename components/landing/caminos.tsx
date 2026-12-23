import { CAMINOS } from '@/lib/landing/ejemplo'
import { cn } from '@/lib/utils'

/** Los tres caminos comparados. `fondo` es el color de los no recomendados, según dónde se muestre. */
export function Caminos({ fondo }: { fondo: string }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
      {CAMINOS.map((c) => (
        <div key={c.nombre} className={cn('flex flex-col gap-3.5 rounded-[18px] p-6 text-primary-foreground', c.recomendado ? 'bg-primary' : fondo)}>
          <div>
            <p className="text-[15px] font-semibold">{c.recomendado ? 'Recomendado' : 'Alternativa'}</p>
            <h3 className="mt-0.5 text-[22px] leading-tight font-semibold">{c.nombre}</h3>
          </div>
          <p>
            <strong className="font-semibold">A favor.</strong> {c.aFavor}
          </p>
          <p>
            <strong className="font-semibold">Riesgo.</strong> {c.riesgo}
          </p>
          <p>
            <strong className="font-semibold">Competencia</strong> {c.competencia}
          </p>
        </div>
      ))}
    </div>
  )
}
