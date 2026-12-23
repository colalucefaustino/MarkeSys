// Empresa ficticia que usan la landing y /recorrido. No sale de la base ni gasta IA.

export const EMPRESA = 'Muebles Talvera'

export const VENTAS = [
  { linea: 'Hogar', porcentaje: 52, destacada: false },
  { linea: 'Escritorios y oficina (18 % el año anterior)', porcentaje: 30, destacada: true },
  { linea: 'Bares y restaurantes', porcentaje: 18, destacada: false },
]

export const HALLAZGOS = [
  { cifra: '3 de 10', texto: 'búsquedas en las que aparece sin que escriban su nombre. Dos de esas tres son de escritorios.' },
  { cifra: '11 de 24', texto: 'reseñas valoran que fabrique a medida.' },
  { cifra: '1 de 24', texto: 'reseñas es de una empresa. Es el punto a resolver para crecer en oficinas.' },
]

export const CAMINOS = [
  {
    nombre: 'Equipar oficinas chicas',
    resumen: 'Los escritorios pasaron del 18 % al 30 % de las ventas.',
    aFavor: 'Es la línea que más crece y ya aparece en 2 de 3 búsquedas de escritorios.',
    riesgo: 'Casi no tiene reseñas de empresas que la respalden.',
    competencia: 'media',
    recomendado: true,
  },
  {
    nombre: 'Muebles para el hogar',
    resumen: 'Es lo que más vende, pero con mucha competencia.',
    aFavor: 'Es el 52 % de las ventas y lo que el equipo mejor conoce.',
    riesgo: 'No aparece en ninguna de las 5 búsquedas de hogar.',
    competencia: 'alta',
    recomendado: false,
  },
  {
    nombre: 'Bares y restaurantes',
    resumen: 'Pedidos grandes, pero pocos por año.',
    aFavor: 'Los pedidos son grandes y aparece en 1 de 2 búsquedas.',
    riesgo: 'Son pocos clientes: perder uno se siente.',
    competencia: 'media',
    recomendado: false,
  },
]

export const DIFERENCIAL =
  'escritorios a la medida de cada oficina, hechos en fábrica propia y con una persona que acompaña el pedido.'

export const ACCIONES = [
  { que: 'Pedir reseñas a las empresas que ya compraron', porque: 'Hoy solo una de las 24 reseñas es de una empresa.', prioridad: 'alta', esfuerzo: 'bajo' },
  { que: 'Crear una página de equipamiento para oficinas', porque: 'Hoy la web muestra los escritorios mezclados con los muebles de hogar.', prioridad: 'alta', esfuerzo: 'medio' },
  { que: 'Mostrar trabajos terminados en oficinas reales', porque: 'El calendario propone dos publicaciones por semana, con el motivo de cada una.', prioridad: 'media', esfuerzo: 'medio' },
]

type Tono = 'ok' | 'atencion' | 'neutro'
export type Paso = {
  menu: string
  titulo: string
  intro: string
  vista: 'filas' | 'caminos' | 'posicionamiento'
  filas?: { titulo: string; detalle: string; estado: string; tono: Tono }[]
}

export const PASOS: Paso[] = [
  {
    menu: 'Datos del negocio',
    titulo: 'Todo lo que se sabe de la empresa, con su origen',
    intro: 'La empresa carga su web y sus planillas. Marky pregunta lo que falta, de a una cosa por vez.',
    vista: 'filas',
    filas: [
      { titulo: 'Qué hace', detalle: 'Fabrica muebles de madera para hogares, oficinas y locales gastronómicos', estado: 'Confirmado por el dueño', tono: 'ok' },
      { titulo: 'Tamaño', detalle: '12 personas y una fábrica propia', estado: 'Confirmado por el dueño', tono: 'ok' },
      { titulo: 'Ventas de 12 meses', detalle: 'Hogar 52 %, oficina 30 %, gastronomía 18 %', estado: 'Planilla de ventas', tono: 'ok' },
      { titulo: 'Diferencial', detalle: 'Fabricación a medida', estado: 'Deducido de la web, falta confirmar', tono: 'atencion' },
    ],
  },
  {
    menu: 'Cómo la encuentran',
    titulo: 'Aparece en 3 de 10 búsquedas',
    intro: 'Se prueban búsquedas de personas que no conocen la empresa. Estas son cuatro de las diez.',
    vista: 'filas',
    filas: [
      { titulo: 'escritorios a medida', detalle: 'Grupo oficina: aparece en 2 de 3', estado: 'Aparece', tono: 'ok' },
      { titulo: 'muebles para oficinas chicas', detalle: 'Grupo oficina', estado: 'Aparece', tono: 'ok' },
      { titulo: 'mesas de comedor de madera', detalle: 'Grupo hogar: aparece en 0 de 5', estado: 'No aparece', tono: 'neutro' },
      { titulo: 'mesas para restaurantes', detalle: 'Grupo gastronomía: aparece en 1 de 2', estado: 'Aparece', tono: 'ok' },
    ],
  },
  {
    menu: 'Qué valoran sus clientes',
    titulo: 'La valoran por hacer a medida, no por la madera',
    intro: 'Se comparan 24 reseñas con lo que la empresa dice de sí misma. Las diferencias muestran oportunidades.',
    vista: 'filas',
    filas: [
      { titulo: 'Fabricación a medida', detalle: 'La web casi no lo menciona', estado: '11 reseñas a favor', tono: 'ok' },
      { titulo: 'Calidad de la madera', detalle: 'Es el mensaje principal de la empresa', estado: '5 reseñas a favor', tono: 'ok' },
      { titulo: 'Experiencia de otras empresas', detalle: 'Las demás son de hogares', estado: 'Solo 1 reseña', tono: 'atencion' },
    ],
  },
  {
    menu: 'Caminos posibles',
    titulo: 'Tres caminos y una recomendación',
    intro: 'Cada camino muestra su evidencia y su riesgo. El dueño puede elegir otro distinto del recomendado.',
    vista: 'caminos',
  },
  {
    menu: 'Cómo se diferencia',
    titulo: 'El lugar que quiere ocupar',
    intro: 'Con el camino elegido, se define qué ofrece, a quién y con qué mensajes.',
    vista: 'posicionamiento',
  },
  {
    menu: 'Plan de acción',
    titulo: 'Qué hacer, y en qué orden',
    intro: 'Las acciones salen del diagnóstico. El plan no avanza hasta que el dueño lo aprueba.',
    vista: 'filas',
    filas: [
      { titulo: 'Pedir reseñas a las empresas que ya compraron', detalle: 'Hoy solo una de las 24 reseñas es de una empresa.', estado: 'Prioridad alta, esfuerzo bajo', tono: 'atencion' },
      { titulo: 'Crear una página de equipamiento para oficinas', detalle: 'Hoy los escritorios están mezclados con los muebles de hogar.', estado: 'Prioridad alta, esfuerzo medio', tono: 'atencion' },
      { titulo: 'Publicar un antes y después de una oficina', detalle: 'Calendario, semana 1. Muestra el trabajo a medida.', estado: 'Prioridad media, esfuerzo medio', tono: 'neutro' },
      { titulo: 'Contar cómo se mide una oficina antes de fabricar', detalle: 'Calendario, semana 1. Responde a una preocupación del cliente.', estado: 'Prioridad media, esfuerzo bajo', tono: 'neutro' },
    ],
  },
]

export const POSICIONAMIENTO = [
  { titulo: 'A quién le habla', texto: 'Dueños y administradores de empresas de 5 a 30 personas que se mudan o suman puestos.' },
  { titulo: 'Qué les preocupa', texto: 'Que los muebles no entren en el espacio y elegir a un proveedor que no conocen.' },
  { titulo: 'Qué promete', texto: 'Medimos tu oficina antes de fabricar y te mostramos trabajos parecidos.' },
  { titulo: 'Qué evita decir', texto: '«Líderes en oficinas». Con una sola reseña de empresas, todavía no lo puede respaldar.' },
]
