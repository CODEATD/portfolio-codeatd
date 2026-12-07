import type { Face } from "./config";

export interface CodiLine {
  face: Face;
  text: string;
  link?: { label: string; href: string };
}

export const CODI_MESSAGES = {
  greet: {
    madrugada: [
      { face: "dormido", text: "¿Programando de madrugada? Buena compañía." },
      { face: "guino", text: "A esta hora salen los mejores commits." },
    ],
    manana: [
      { face: "feliz", text: "¡Buen día! Soy Codi, el asistente de CODE ATD." },
      { face: "guino", text: "Café listo. Si tocas mi icono hay accesos rápidos." },
    ],
    tarde: [
      { face: "feliz", text: "¡Hola! Soy Codi. Si quieres música lofi, tócame." },
      { face: "guino", text: "Buenas tardes. Pasa y mira los proyectos." },
    ],
    noche: [
      { face: "cool", text: "Buenas noches. Tócame si quieres poner algo de lofi." },
      { face: "feliz", text: "¡Hola! Soy Codi. Bienvenido a codeatd.dev." },
    ],
  },

  events: {
    musicOn: [
      { face: "wow", text: "Modo lofi activado. Ahora sí." },
      { face: "cool", text: "Buena vibra para explorar el portafolio." },
    ],
    musicOff: [{ face: "neutral", text: "Silencio en el estudio." }],
    copy: [
      { face: "wow", text: "¡Copiado! Buen ojo." },
      { face: "guino", text: "Ctrl+C aprobado." },
    ],
    returnTab: [
      { face: "sorpresa", text: "¡Volviste! Aquí sigo cuidando la esquina." },
      { face: "feliz", text: "Bienvenido de vuelta." },
    ],
    bottom: [
      { face: "feliz", text: "Llegaste al final. ¿Construimos algo juntos?" },
      { face: "guino", text: "Si buscas el CV o WhatsApp, los tengo aquí." },
    ],
    notFound: [
      { face: "glitch", text: "404… aquí solo hay cables sueltos." },
    ],
    rapidClick: [
      { face: "xd", text: "¡Ey, cosquillas no!" },
      { face: "xd", text: "Stack overflow de clics." },
    ],
    easterEgg: {
      face: "wow" as Face,
      text: "¡Me encontraste! Tengo mi propio laboratorio con 22 caras.",
    },
  },

  thoughts: [
    { face: "neutral", text: "Todo este sitio corre con Astro + WordPress headless." },
    { face: "guino", text: "Psst… escribe «codi» en tu teclado." },
    { face: "feliz", text: "Si te molesto, puedes silenciarme con la × del globo." },
    { face: "exito", text: "Build en verde. Cero errores en consola." },
  ] as CodiLine[],

  // Passive hover reactions for LogoMarquee items (data-codi="<name lowercase>")
  hover: {
    astro: { face: "wow", text: "Astro: el motor de este mismo portafolio." },
    wordpress: { face: "guino", text: "WordPress headless con CPT, ACF y REST API." },
    gsap: { face: "cool", text: "GSAP: animaciones suaves sin pasarse." },
    figma: { face: "feliz", text: "Todo empieza bien diseñado en Figma." },
    react: { face: "feliz", text: "React + TypeScript para apps interactivas." },
    vue: { face: "wow", text: "Vue 3: limpio, reactivo y rapidísimo." },
    "next.js": { face: "cool", text: "Next.js para sistemas Full Stack en producción." },
    "tailwind css": { face: "exito", text: "Tailwind v4 con tokens propios de marca." },
    typescript: { face: "exito", text: "TypeScript + Zod: cero sorpresas en producción." },
    flutter: { face: "feliz", text: "Flutter para apps móviles multiplataforma." },
    n8n: { face: "wow", text: "n8n: automatizaciones y agentes en producción." },
    docker: { face: "cool", text: "Docker: «en mi máquina funciona» resuelto." },
    supabase: { face: "exito", text: "Supabase: Postgres, Realtime y RLS." },
    netlify: { face: "guino", text: "Netlify + build hook automático desde WordPress." },
    woocommerce: { face: "feliz", text: "Tiendas reales con WooCommerce a medida." },
    shopify: { face: "feliz", text: "E-commerce en Shopify listo para vender." },
  } as Record<string, CodiLine>,
} as const;
