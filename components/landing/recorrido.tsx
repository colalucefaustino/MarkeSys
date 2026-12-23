'use client'

import { useEffect, useRef, useState } from 'react'
import { Caminos } from '@/components/landing/caminos'
import { Promesas, SolicitudForm } from '@/components/landing/solicitud-form'
import { DIFERENCIAL, EMPRESA, PASOS, POSICIONAMIENTO } from '@/lib/landing/ejemplo'
import { cn } from '@/lib/utils'

const TONO = { ok: 'text-[#2C6B42]', atencion: 'text-[#8F3E0B]', neutro: 'text-[#6B5848]' }
const BOTON = 'min-h-[50px] cursor-pointer rounded-lg px-5 font-semibold md:px-6'
const FORMULARIO = PASOS.length

/** Recorrido de ejemplo: seis pasos y, al final, el formulario en la misma página. */
export function Recorrido() {
  const [i, setI] = useState(0)
  const panel = useRef<HTMLElement>(null)
  const primera = useRef(true)
  const paso = PASOS[i]
  const actual = Math.min(i, PASOS.length - 1)

  // Al cambiar de paso, volver al comienzo del panel si quedó arriba de la pantalla (celular).
  useEffect(() => {
    if (primera.current) {
      primera.current = false
      return
    }
    const el = panel.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
    el?.querySelector('h1')?.focus({ preventScroll: true })
  }, [i])

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-x-12 gap-y-5 px-6 pt-[clamp(20px,2.8vw,36px)] pb-14 md:flex-row">
      <nav aria-label="Pasos del recorrido" className="md:w-[230px] md:shrink-0">
        <p className="text-xl font-semibold">{EMPRESA}</p>
        <p className="mb-3.5 text-[15px] text-[#6B5848]">Empresa ficticia, datos de ejemplo</p>
        <div aria-hidden className="flex gap-[5px] md:hidden">
          {PASOS.map((p, n) => (
            <span key={p.menu} className={cn('h-1.5 flex-1 rounded-full', n <= actual ? 'bg-primary' : 'bg-[#E3CDB2]')} />
          ))}
        </div>
        <div className="hidden flex-col gap-1 md:flex">
          {PASOS.map((p, n) => (
            <button
              key={p.menu}
              type="button"
              aria-current={n === i ? 'step' : undefined}
              onClick={() => setI(n)}
              className={cn('min-h-[46px] cursor-pointer rounded-[10px] px-3.5 text-left', n === i ? 'bg-foreground font-semibold text-card' : 'hover:bg-foreground/5')}
            >
              {p.menu}
            </button>
          ))}
        </div>
      </nav>

      <main ref={panel} className="min-w-0 flex-1">
        <div className="rounded-3xl bg-card p-[clamp(22px,3.4vw,44px)]">
          <h1 tabIndex={-1} className="text-[clamp(28px,3.2vw,38px)] leading-[1.12] font-semibold tracking-[-0.02em] outline-none">
            {paso ? paso.titulo : 'Solicitá una presentación'}
          </h1>
          <p className="mt-2.5 mb-7 max-w-[42em] text-lg text-[#5E4B3C]">
            {paso ? paso.intro : 'Contanos sobre tu empresa y te mostramos cómo MarkeSys puede ayudarte a decidir los próximos pasos.'}
          </p>

          {paso?.filas?.map((f) => (
            <div key={f.titulo} className="flex flex-wrap justify-between gap-x-7 gap-y-1 border-t-[1.5px] border-input py-3.5">
              <div className="min-w-0 flex-[1_1_340px] max-sm:basis-full">
                <p className="font-semibold">{f.titulo}</p>
                <p className="mt-0.5 text-[#5E4B3C]">{f.detalle}</p>
              </div>
              <p className={cn('font-medium sm:basis-[210px]', TONO[f.tono])}>{f.estado}</p>
            </div>
          ))}

          {paso?.vista === 'caminos' && <Caminos fondo="bg-background" />}

          {paso?.vista === 'posicionamiento' && (
            <>
              <p className="mb-7 rounded-[18px] bg-primary p-[26px] text-[25px] leading-[1.28] font-semibold text-primary-foreground first-letter:uppercase">
                {DIFERENCIAL}
              </p>
              <dl className="grid gap-7 sm:grid-cols-2">
                {POSICIONAMIENTO.map((p) => (
                  <div key={p.titulo}>
                    <dt className="font-semibold">{p.titulo}</dt>
                    <dd className="mt-1 text-[#5E4B3C]">{p.texto}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {!paso && (
            <>
              <Promesas className="mb-7" />
              <SolicitudForm />
            </>
          )}
        </div>

        <div className="mt-[18px] flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => setI(i - 1)} className={cn(BOTON, 'border-[1.5px] border-foreground hover:bg-foreground/5', i === 0 && 'max-md:hidden md:invisible')}>
            Anterior
          </button>
          <span className="text-[#5E4B3C]">{paso ? `Paso ${i + 1} de ${PASOS.length}` : 'Recorrido completo'}</span>
          {i < FORMULARIO && (
            <button type="button" onClick={() => setI(i + 1)} className={cn(BOTON, 'bg-primary text-primary-foreground hover:bg-primary/85')}>
              {i === FORMULARIO - 1 ? 'Solicitar una presentación' : 'Siguiente'}
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
