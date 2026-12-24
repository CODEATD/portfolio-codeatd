// Metadata configuration
export const siteConfig = {
  name: 'CODE ATD',
  brandName: 'CODEATD',
  title: 'CODE ATD | Adolfo Torres — Desarrollador Full Stack',
  description: 'Ingeniero en Sistemas y Desarrollador Full Stack. Creo sitios web, tiendas online y apps a medida con Astro, React, Vue y WordPress headless.',
  author: 'Adolfo Torres (CODE ATD)',
  url: 'https://codeatd.dev',
  ogImage: '/og-image.jpg',
  timeZone: 'America/Caracas', // IANA TimeZone para Intl.DateTimeFormat
};

// Navigation for Header and Footer
// "/#section" (not "#section") so the links also work from /blog and other subpages
// (contact details and social links come from WordPress: Site Settings)
export const navLinks = [
  { name: "Sobre mí", href: "/#about" },
  { name: "Experiencia", href: "/#experience" },
  { name: "Proyectos", href: "/projects" },
] as const;

export const resourceLinks = [
  {
    key: "blog",
    name: "Blog",
    href: "/blog",
    icon: "ri-article-line",
    soon: false,
  },
  {
    key: "tools",
    name: "Herramientas",
    href: "/tools",
    icon: "ri-tools-line",
    soon: false,
  },
  {
    key: "roadmap",
    name: "Rutas",
    href: "/roadmap",
    icon: "ri-route-line",
    soon: true,
  },
] as const;

export const footerNavCol1 = [
  { name: "Sobre mí", href: "/#about" },
  { name: "Proyectos", href: "/projects" },
  { name: "Blog", href: "/blog" },
] as const;

export const footerNavCol2 = [
  { name: "Experiencia", href: "/#experience" },
  { name: "Herramientas", href: "/tools" },
  { name: "Contacto", href: "/contact" },
] as const;

