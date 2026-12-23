import { CAMINOS } from '@/lib/landing/ejemplo'
import { cn } from '@/lib/utils'
import s from './portada.module.css'

const GUIA = '#F28C38'
const RAMA = '#EFDDC6'

function Banda({ d, color, ancho }: { d: string; color: string; ancho: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={ancho} vectorEffect="non-scaling-stroke" />
}

/** Los nombres de los caminos, centrados sobre cada banda. `alturas` son los centros en px. */
function Etiquetas({ alturas, className, titulo }: { alturas: number[]; className: string; titulo: string }) {
  return CAMINOS.map((c, i) => (
    <div key={c.nombre} style={{ top: alturas[i] }} className={cn('absolute flex -translate-y-1/2 flex-col text-primary-foreground', className)}>
      {c.recomendado && <span className="text-[15px] leading-[1.3] font-semibold">Camino recomendado</span>}
      <span className={cn('leading-[1.18] font-semibold', c.recomendado ? titulo : 'text-[22px]')}>{c.nombre}</span>
      <span className={cn('mt-[3px] text-base leading-[1.35]', !c.recomendado && 'text-[#5E4B3C]')}>{c.resumen}</span>
    </div>
  ))
}

export function Portada() {
  return (
    <section className="overflow-hidden pt-[clamp(20px,2.2vw,28px)] pb-[clamp(44px,4.4vw,56px)]">
      <div className="mx-auto max-w-[1200px] px-6">
        <h1 className="text-[max(min(14.4vw,56px),min(8.6vw,112px))] leading-[0.97] font-semibold tracking-[-0.035em] text-balance">
          Decidí hacia dónde llevar tu negocio.
        </h1>
      </div>

      <div className={cn(s.escena, 'mt-7')}>
        <div className={s.ancho} aria-hidden>
          <svg className={cn(s.lienzo, s.ramasAnchas)} viewBox="0 0 1000 400" preserveAspectRatio="none">
            <Banda d="M300 316 L1010 316" color={RAMA} ancho={96} />
            <Banda d="M380 316 C540 316 500 196 660 196 L1010 196" color={RAMA} ancho={96} />
          </svg>
          <svg className={cn(s.lienzo, s.guiaAncha)} viewBox="0 0 1000 400" preserveAspectRatio="none">
            <Banda d="M-10 316 L370 316 C560 316 480 66 660 66 L1010 66" color={GUIA} ancho={124} />
          </svg>
        </div>

        <div className="relative mx-auto max-w-[1200px] px-6">
          <div className="max-w-[440px]">
            <p className="text-[19px] leading-normal text-[#5E4B3C]">
              MarkeSys es una herramienta de dirección estratégica para pymes. Ordena tus datos, te muestra los caminos posibles y arma un
              plan para avanzar por el que elijas.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#solicitar" className="rounded-lg bg-foreground px-5 py-3.5 font-semibold text-card hover:bg-foreground/90">
                Solicitar una presentación
              </a>
              <a href="#ejemplo" className="rounded-lg border-[1.5px] border-foreground px-5 py-[13px] font-semibold hover:bg-foreground/5">
                Ver un ejemplo
              </a>
            </div>
          </div>
          <div className={s.ancho}>
            <div className="absolute top-[316px] left-6 -translate-y-1/2 text-primary-foreground">
              <p className="text-[22px] leading-[1.18] font-semibold">
                Una fábrica de muebles,
                <br />
                tres caminos posibles
              </p>
              <p className="mt-[5px] text-[15px] leading-[1.3]">Empresa ficticia, con datos de ejemplo.</p>
            </div>
          </div>
        </div>

        <div className={s.ancho}>
          <Etiquetas alturas={[66, 196, 316]} className="right-6 left-[66%]" titulo="text-[28px]" />
        </div>
      </div>

      <div className={s.angosto}>
        <div className="mt-9 mb-3.5 px-6">
          <p className="text-[22px] leading-[1.18] font-semibold">Una fábrica de muebles, tres caminos posibles</p>
          <p className="mt-[5px] text-[15px] text-[#6B5848]">Empresa ficticia, con datos de ejemplo.</p>
        </div>
        <div className="relative h-[420px]">
          <svg aria-hidden className={cn(s.lienzo, s.ramasAngostas)} viewBox="0 0 100 420" preserveAspectRatio="none">
            <Banda d="M14 90 L14 270 C14 330 22 364 36 364 L104 364" color={RAMA} ancho={104} />
            <Banda d="M14 90 L14 150 C14 210 22 244 36 244 L104 244" color={RAMA} ancho={104} />
          </svg>
          <svg aria-hidden className={cn(s.lienzo, s.guiaAngosta)} viewBox="0 0 100 420" preserveAspectRatio="none">
            <Banda d="M14 -10 L14 24 C14 84 22 118 36 118 L104 118" color={GUIA} ancho={116} />
          </svg>
          <Etiquetas alturas={[118, 244, 364]} className="right-3.5 left-[31%]" titulo="text-[min(23px,5.8vw)]" />
        </div>
      </div>
    </section>
  )
}
