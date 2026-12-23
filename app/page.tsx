import Link from 'next/link'
import type { Metadata } from 'next'
import { Logo } from '@/components/logo'
import { Ejemplo } from '@/components/landing/ejemplo'
import { Portada } from '@/components/landing/portada'
import { Promesas, SolicitudForm } from '@/components/landing/solicitud-form'
import { EMPRESA } from '@/lib/landing/ejemplo'

export const metadata: Metadata = {
  title: 'MarkeSys | Dirección estratégica para pymes',
  description: 'Ordena los datos de tu empresa, te muestra los caminos posibles y arma un plan para avanzar por el que elijas.',
}

const ETAPAS = [
  { titulo: 'Diagnóstico', pregunta: '¿Dónde estás hoy?', texto: 'Tus ventas, tus reseñas y cómo te encuentran.' },
  { titulo: 'Dirección', pregunta: '¿Hacia dónde conviene ir?', texto: 'Tres caminos comparados. Vos elegís uno.' },
  { titulo: 'Plan de acción', pregunta: '¿Qué hacer primero?', texto: 'Acciones ordenadas por prioridad y esfuerzo.' },
]

const ANCHO = 'mx-auto max-w-[1200px] px-6'
const H2 = 'text-[clamp(32px,3.8vw,46px)] leading-[1.1] font-semibold tracking-[-0.02em]'

export default function Landing() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-[17px] leading-[1.55] text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className={`${ANCHO} flex w-full items-center justify-between gap-4 py-5`}>
        <Logo />
        <nav className="flex items-center gap-7 text-base" aria-label="Principal">
          <a href="#como-funciona" className="hidden py-2.5 text-[#5E4B3C] hover:text-foreground md:block">
            Cómo funciona
          </a>
          <a href="#ejemplo" className="hidden py-2.5 text-[#5E4B3C] hover:text-foreground md:block">
            Ejemplo
          </a>
          <a href="#solicitar" className="rounded-[10px] bg-foreground px-[18px] py-[11px] font-medium whitespace-nowrap text-card hover:bg-foreground/90">
            Solicitar<span className="max-md:sr-only"> presentación</span>
          </a>
        </nav>
      </header>

      <main className="flex grow flex-col">
        <Portada />

        <section className="bg-foreground text-card">
          <div className={`${ANCHO} grid items-center gap-x-18 gap-y-7 py-[clamp(40px,5.6vw,72px)] md:grid-cols-2`}>
            <h2 className="text-[clamp(28px,3.6vw,42px)] leading-[1.12] font-semibold tracking-[-0.02em] text-balance">
              En una pyme, las decisiones grandes se toman entre mil cosas urgentes.
            </h2>
            <div className="flex flex-col gap-2.5 text-xl text-[#E6D3BE]">
              <p>Los datos están repartidos.</p>
              <p>Se decide por intuición.</p>
              <p>La estrategia queda en una charla.</p>
            </div>
          </div>
        </section>

        <section id="como-funciona" className={`${ANCHO} w-full py-[clamp(44px,5vw,64px)]`}>
          <h2 className={H2}>De tus datos a un plan, en tres etapas</h2>
          <ol className="mt-8 grid gap-[clamp(22px,2.8vw,36px)] md:grid-cols-3">
            {ETAPAS.map((e) => (
              <li key={e.titulo} className="border-t-[3px] border-foreground pt-5">
                <h3 className="text-[25px] leading-tight font-semibold">{e.titulo}</h3>
                <p className="mt-1 mb-3 font-medium text-accent-foreground">{e.pregunta}</p>
                <p className="text-[#5E4B3C]">{e.texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-[clamp(26px,3vw,36px)] leading-[1.15] font-semibold tracking-[-0.02em]">
            La IA analiza. <span className="inline-block">La decisión es tuya.</span>
          </p>
        </section>

        <section id="ejemplo" className="bg-card">
          <div className={`${ANCHO} py-[clamp(48px,6.9vw,88px)]`}>
            <h2 className={H2}>Mirá cómo decide una fábrica de muebles</h2>
            <p className="mt-3.5 max-w-[40em] text-[19px] text-[#5E4B3C]">
              {EMPRESA} es una empresa ficticia de 12 personas. Vende para hogares, oficinas y locales gastronómicos, y tiene que elegir en
              qué enfocarse.
            </p>
            <Ejemplo />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3.5">
              <Link href="/recorrido" className="rounded-lg bg-foreground px-[22px] py-3.5 font-semibold text-card hover:bg-foreground/90">
                Ver el recorrido completo
              </Link>
              <span className="text-[#5E4B3C]">Son seis pasos y no hace falta registrarse.</span>
            </div>
          </div>
        </section>

        <section id="solicitar" className="grow bg-primary text-primary-foreground">
          <div className={`${ANCHO} grid gap-x-18 gap-y-8 py-[clamp(48px,6.9vw,88px)] lg:grid-cols-[1fr_1.25fr]`}>
            <div>
              <h2 className="text-[clamp(36px,4.4vw,54px)] leading-[1.05] font-semibold tracking-[-0.025em] text-balance">Solicitá una presentación</h2>
              <p className="mt-5 max-w-[26em] text-xl">
                Contanos sobre tu empresa y te mostramos cómo MarkeSys puede ayudarte a decidir los próximos pasos.
              </p>
              <Promesas className="mt-6" />
            </div>
            <div className="self-start rounded-3xl bg-card p-[clamp(22px,3vw,36px)] text-foreground">
              <SolicitudForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
