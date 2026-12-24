import type { Face } from "./config";

export interface CodiLine {
  face: Face;
  text: string;
  link?: { label: string; href: string };
}

export const CODI_MESSAGES = {
  greet: {
    madrugada: [
      { face: "dormido", text: "¿Programando de madrugada? Aquí te hago guardia." },
      { face: "guino", text: "A esta hora salen los mejores commits… y los más peligrosos." },
      { face: "cool", text: "Turno nocturno activado. Pasa sin hacer ruido." },
    ],
    manana: [
      { face: "feliz", text: "¡Buen día! Soy Codi, el guardián de esta esquina." },
      { face: "guino", text: "Café listo. Si me tocas, te abro los accesos rápidos." },
      { face: "exito", text: "Mañana productiva: build en verde y cero bugs (por ahora)." },
    ],
    tarde: [
      { face: "feliz", text: "¡Hola! Soy Codi. Si quieres música lofi, tócame." },
      { face: "guino", text: "Buenas tardes. Pasa, mira los proyectos y pon a prueba mi paciencia." },
      { face: "cool", text: "Bienvenido a codeatd.dev. Yo solo vigilo que no se rompa nada." },
    ],
    noche: [
      { face: "cool", text: "Buenas noches. Tócame si quieres poner algo de lofi." },
      { face: "feliz", text: "¡Hola! Soy Codi. Buena hora para explorar el portafolio." },
      { face: "guino", text: "Modo nocturno natural. Si ves un bug a esta hora, es una feature." },
    ],
  },

  routes: {
    "/projects": {
      face: "cool",
      text: "Aquí está el trabajo real. Filtra por categoría o abre los Figma.",
    },
    "/blog": {
      face: "guino",
      text: "Apuntes técnicos, código real y cero relleno.",
    },
    "/tools": {
      face: "cool",
      text: "Las herramientas que sí usamos. Cero relleno ni enlaces patrocinados.",
    },
    "/contact": {
      face: "feliz",
      text: "¿Tienes una idea? Escribe aquí o abre mi menú para WhatsApp.",
    },
  } as Record<string, CodiLine>,

  events: {
    musicOn: [
      { face: "wow", text: "Modo lofi activado. Ahora sí sube la productividad." },
      { face: "cool", text: "Buena vibra para recorrer el portafolio." },
      { face: "feliz", text: "Beats suaves, código limpio. Así se trabaja." },
    ],
    musicOff: [
      { face: "neutral", text: "Silencio en el estudio." },
      { face: "guino", text: "Pausa musical. Aquí sigo atento." },
    ],
    themeLight: [
      { face: "sorpresa", text: "¿Modo claro? Mis ojos de terminal sufren… pero respeto tu valentía." },
      { face: "xd", text: "¡Demasiada luz! Dame un segundo para ajustar el contraste." },
    ],
    themeDark: [
      { face: "cool", text: "Modo oscuro activado. Ahora sí volvimos a la civilización." },
      { face: "exito", text: "Dark mode: tus ojos y mi batería te lo agradecen." },
    ],
    copy: [
      { face: "wow", text: "¡Copiado! Buen ojo." },
      { face: "guino", text: "Ctrl+C aprobado. Úsalo con sabiduría." },
      { face: "feliz", text: "Directo al portapapeles. Sin juicios." },
    ],
    codeCopy: [
      { face: "exito", text: "Snippet copiado. Ojalá compile a la primera." },
      { face: "guino", text: "Código listo para pegar. No olvides probarlo antes de prod." },
    ],
    formSuccess: [
      { face: "exito", text: "¡Mensaje enviado! Ya le aviso a Adolfo por interno." },
      { face: "feliz", text: "¡Recibido! Te responde en menos de 24 horas." },
    ],
    faq: [
      { face: "guino", text: "Buenas preguntas. Si te queda alguna duda, en Contacto la resolvemos." },
    ],
    returnTab: [
      { face: "sorpresa", text: "¡Volviste! Pensé que me habías dejado en visto." },
      { face: "feliz", text: "Bienvenido de vuelta. Aquí sigo cuidando la esquina." },
      { face: "guino", text: "Regresaste justo a tiempo. Todo sigue en orden." },
    ],
    bottom: [
      { face: "feliz", text: "Llegaste al final. ¿Construimos algo juntos?" },
      { face: "guino", text: "Si buscas el CV o WhatsApp, los tengo aquí abajo." },
      { face: "exito", text: "Recorrido completo. Mi jefe responde en menos de 24 h." },
    ],
    notFound: [
      { face: "glitch", text: "404… aquí solo hay cables sueltos y un div sin cerrar." },
    ],
    rapidClick: [
      { face: "xd", text: "¡Ey, cosquillas no!" },
      { face: "xd", text: "Stack overflow de clics." },
      { face: "sorpresa", text: "Tranquilo, no soy un botón de deploy en viernes." },
    ],
    easterEgg: {
      face: "wow" as Face,
      text: "¡Me encontraste! Tengo mi propio laboratorio con 22 caras y consola en vivo.",
    },
  },

  thoughts: [
    { face: "neutral", text: "Todo este sitio corre con Astro + WordPress headless." },
    { face: "guino", text: "Psst… escribe «codi» en tu teclado cuando nadie mire." },
    { face: "cool", text: "Dato real: mi jefe nunca hace deploy un viernes sin backup." },
    { face: "exito", text: "Build en verde. Cero errores en consola. Paz mental." },
    { face: "feliz", text: "Si paso mucho rato hablando, puedes silenciarme con la ×." },
    { face: "guino", text: "Pasa el cursor por los logos de tecnologías, tengo opinión de todos." },
  ] as CodiLine[],

  // Passive hover reactions for all 32 LogoMarquee items (data-codi="<name lowercase>")
  hover: {
    figma: { face: "feliz", text: "Figma: donde todo empieza antes de escribir una sola línea." },
    supabase: { face: "exito", text: "Supabase: Postgres, Realtime y RLS sin dolores de cabeza." },
    netlify: { face: "guino", text: "Netlify + build hook automático desde WordPress." },
    framer: { face: "cool", text: "Framer: prototipos interactivos y landings a velocidad luz." },
    react: { face: "feliz", text: "React + TypeScript para interfaces complejas en producción." },
    vue: { face: "wow", text: "Vue 3: limpio, reactivo y absurdamente cómodo." },
    cursor: { face: "cool", text: "Cursor: pair programming con IA a diario." },
    openai: { face: "wow", text: "OpenAI: integraciones de IA, flujos y agentes reales." },
    github: { face: "exito", text: "GitHub: PRs limpios, ramas ordenadas y cero force-push a main." },
    notion: { face: "feliz", text: "Notion: segundo cerebro para proyectos, notas y clientes." },
    flutter: { face: "feliz", text: "Flutter: una base de código, apps fluidas en iOS y Android." },
    astro: { face: "wow", text: "Astro: el motor ultrarrápido de este mismo portafolio." },
    expo: { face: "cool", text: "Expo: iterar en móvil sin pelearse con Xcode cada hora." },
    "tailwind css": { face: "exito", text: "Tailwind v4 con tokens propios de marca y cero CSS muerto." },
    n8n: { face: "wow", text: "n8n: automatizaciones y flujos con IA trabajando 24/7." },
    gemini: { face: "wow", text: "Gemini: razonamiento largo y flujos agénticos de verdad." },
    docker: { face: "cool", text: "Docker: «en mi máquina funciona» oficialmente resuelto." },
    wordpress: { face: "guino", text: "WordPress headless con CPT, ACF Pro y REST API a medida." },
    unity: { face: "sorpresa", text: "Unity: también hubo etapa de videojuegos y 3D interactivo." },
    photoshop: { face: "feliz", text: "Photoshop: retoque fino y piezas visuales al píxel." },
    "after effects": { face: "wow", text: "After Effects: motion graphics para cuando CSS no alcanza." },
    "premiere pro": { face: "cool", text: "Premiere Pro: edición del showreel y video de producto." },
    typescript: { face: "exito", text: "TypeScript + Zod: cero sorpresas silenciosas en producción." },
    "node.js": { face: "cool", text: "Node.js: APIs, scripts de automatización y tooling propio." },
    "next.js": { face: "cool", text: "Next.js para sistemas Full Stack listos para escalar." },
    dart: { face: "feliz", text: "Dart: tipado fuerte y rápido detrás de cada app en Flutter." },
    php: { face: "guino", text: "PHP moderno: el motor silencioso detrás de WordPress y endpoints." },
    git: { face: "exito", text: "Git: commits semánticos y un historial que sí da gusto leer." },
    shopify: { face: "feliz", text: "Shopify: tiendas rápidas listas para convertir desde el día uno." },
    mongodb: { face: "cool", text: "MongoDB: documentos flexibles cuando el esquema evoluciona rápido." },
    gsap: { face: "cool", text: "GSAP: animaciones suaves y precisas (como mi abanico radial)." },
    woocommerce: { face: "feliz", text: "WooCommerce: e-commerce real a medida y sin plantillas infladas." },
  } as Record<string, CodiLine>,

  // Calmer hover reactions for curated page UI elements (20 s cooldown per element)
  uiHover: {
    "cta-talk": { face: "feliz", text: "No muerde. Responde en menos de 24 horas." },
    cv: { face: "guino", text: "CV al día y sin relleno. También lo tengo en mi menú." },
    showreel: { face: "wow", text: "Showreel en marcha: proyectos reales en menos de un minuto." },
    "figma-btn": { face: "feliz", text: "El diseño original en Figma, frame por frame." },
    "codi-self": { face: "xd", text: "¡Ey, ese soy yo! Confirmo que salí bien en la foto." },
    "clients-map": { face: "cool", text: "Clientes en varios países… todo coordinado desde Venezuela." },
    clock: { face: "guino", text: "Hora local de Adolfo. Si es tarde, igual suele responder." },
  } as Record<string, CodiLine>,
} as const;
