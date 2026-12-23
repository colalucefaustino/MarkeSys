'use client'

import { useState } from 'react'
import { Caminos } from '@/components/landing/caminos'
import { ACCIONES, DIFERENCIAL, HALLAZGOS, VENTAS } from '@/lib/landing/ejemplo'
import { cn } from '@/lib/utils'

const ETAPAS = ['Diagnóstico', 'Dirección', 'Plan de acción'] as const
const TITULO = 'text-[25px] leading-tight font-semibold'

export function Ejemplo() {
  const [etapa, setEtapa] = useState<(typeof ETAPAS)[number]>('Diagnóstico')
  return (
    <>
      <div role="group" aria-label="Etapas del ejemplo" className="mt-8 flex flex-wrap gap-2">
        {ETAPAS.map((e) => (
          <button
            key={e}
            type="button"
            aria-pressed={etapa === e}
            onClick={() => setEtapa(e)}
            className={cn(
              'min-h-12 cursor-pointer rounded-lg border-[1.5px] border-foreground px-[clamp(9px,1.8vw,22px)] text-[clamp(15px,1.4vw,17px)] font-semibold',
              etapa === e ? 'bg-foreground text-card' : 'hover:bg-foreground/5',
            )}
          >
            {e}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-3xl bg-background p-[clamp(22px,3.4vw,44px)]">
        {etapa === 'Diagnóstico' && (
          <div className="grid gap-11 lg:grid-cols-2">
            <div>
              <h3 className={TITULO}>Los escritorios crecen, pero el hogar sigue siendo la mitad del negocio</h3>
              <p className="mt-5 mb-3.5 font-medium">Ventas de los últimos 12 meses</p>
              <div className="flex flex-col gap-4">
                {VENTAS.map((v) => (
                  <div key={v.linea}>
                    <div className="flex justify-between gap-3">
                      <span>{v.linea}</span>
                      <strong className="font-semibold whitespace-nowrap">{v.porcentaje} %</strong>
                    </div>
                    <div className="mt-1.5 h-3.5 rounded-full bg-[#EFDDC6]">
                      <div className={cn('h-full rounded-full', v.destacada ? 'bg-primary' : 'bg-foreground')} style={{ width: `${v.porcentaje}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-6">
              {HALLAZGOS.map((h) => (
                <div key={h.cifra}>
                  <p className="text-[44px] leading-none font-semibold">{h.cifra}</p>
                  <p className="mt-2 text-[#5E4B3C]">{h.texto}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {etapa === 'Dirección' && (
          <>
            <h3 className={cn(TITULO, 'mb-6')}>Tres caminos, comparados con los mismos criterios</h3>
            <Caminos fondo="bg-card" />
            <p className="mt-7 max-w-[44em] text-xl">
              <strong className="font-semibold">Cómo se diferencia:</strong> {DIFERENCIAL}
            </p>
          </>
        )}

        {etapa === 'Plan de acción' && (
          <>
            <h3 className={cn(TITULO, 'mb-3')}>Qué hacer primero para crecer en oficinas</h3>
            <ol>
              {ACCIONES.map((a) => (
                <li key={a.que} className="flex flex-wrap gap-x-8 gap-y-2 border-t-[1.5px] border-[#DCC5A8] py-5">
                  <div className="min-w-0 flex-[1_1_420px] max-sm:basis-full">
                    <p className="text-[19px] font-semibold">{a.que}</p>
                    <p className="mt-1 text-[#5E4B3C]">{a.porque}</p>
                  </div>
                  <div className="basis-[210px] text-base">
                    <p>
                      <strong className="font-semibold">Prioridad</strong> {a.prioridad}
                    </p>
                    <p>
                      <strong className="font-semibold">Esfuerzo</strong> {a.esfuerzo}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </>
  )
}
