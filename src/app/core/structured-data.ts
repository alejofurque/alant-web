interface PageContext {
  /** Origen público confirmado, sin barra final. */
  origin: string;
  path: string;
  title: string;
  description: string;
  /** Nombre corto de la página en la ruta de navegación; el inicio no lleva. */
  breadcrumb?: string;
}

const SERVICES = [
  {
    id: 'software',
    name: $localize`:@@showcase.system.name:Software a medida`,
    description: $localize`:@@showcase.system.summary:Sistemas de gestión, portales y herramientas internas para tu operación.`,
  },
  {
    id: 'automatizacion',
    name: $localize`:@@showcase.flow.name:Integraciones y automatización`,
    description: $localize`:@@showcase.flow.summary:ERP, CRM, ecommerce, pagos y WhatsApp conectados, con IA donde aporta.`,
  },
  {
    id: 'web',
    name: $localize`:@@showcase.web.name:Desarrollo web`,
    description: $localize`:@@showcase.web.summary:Sitios corporativos claros, rápidos y preparados para buscadores.`,
  },
];

/**
 * Datos schema.org que explican a los buscadores qué es ALANT y qué ofrece.
 * Solo hechos publicados en el sitio: sin reseñas, premios, clientes ni datos de contacto.
 */
export function structuredData({ origin, path, title, description, breadcrumb }: PageContext) {
  const url = new URL(path, origin).href;
  const organization = { '@id': `${origin}/#organizacion` };
  const site = { '@id': `${origin}/#sitio` };
  const graph: object[] = [
    {
      '@type': 'Organization',
      ...organization,
      name: 'ALANT',
      url: `${origin}/`,
      logo: `${origin}/logo-alant.png`,
      image: `${origin}/compartir.jpg`,
      description: $localize`:@@seo.organization:Estudio de ingeniería de software que diseña, desarrolla e integra sistemas a medida para PyMEs y empresas medianas.`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Córdoba',
        addressRegion: 'Córdoba',
        addressCountry: 'AR',
      },
      areaServed: { '@type': 'Country', name: 'Argentina' },
    },
    {
      '@type': 'WebSite',
      ...site,
      name: 'ALANT',
      url: `${origin}/`,
      inLanguage: 'es',
      publisher: organization,
    },
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: title,
      description,
      inLanguage: 'es',
      isPartOf: site,
      about: organization,
    },
  ];
  if (path === '/servicios')
    for (const service of SERVICES)
      graph.push({
        '@type': 'Service',
        '@id': `${url}#${service.id}`,
        url: `${url}#${service.id}`,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        provider: organization,
        areaServed: { '@type': 'Country', name: 'Argentina' },
      });
  if (breadcrumb)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: $localize`:@@seo.home:Inicio`,
          item: `${origin}/`,
        },
        { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
      ],
    });
  return { '@context': 'https://schema.org', '@graph': graph };
}
