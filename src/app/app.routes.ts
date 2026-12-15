import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: $localize`:@@home.pageTitle:Software a medida para empresas en Argentina | ALANT`,
    data: {
      description: $localize`:@@home.metaDescription:Sistemas de gestión, integraciones y automatización para PyMEs y empresas medianas. ALANT, estudio de ingeniería de software en Córdoba, Argentina.`,
    },
  },
  {
    path: 'servicios',
    loadComponent: () => import('./features/services/services-page').then((m) => m.ServicesPage),
    title: $localize`:@@servicesPage.metaTitle:Software a medida, integraciones y desarrollo web | ALANT`,
    data: {
      breadcrumb: $localize`:@@nav.services:Servicios`,
      description: $localize`:@@servicesPage.metaDescription:Sistemas de gestión, portales, integración de ERP, CRM, pagos y WhatsApp, automatización con IA y sitios corporativos. Mirá qué incluye cada servicio.`,
    },
  },
  {
    path: 'estudio',
    loadComponent: () => import('./features/studio/studio-page').then((m) => m.StudioPage),
    title: $localize`:@@studioPage.metaTitle:Estudio de ingeniería de software en Córdoba | ALANT`,
    data: {
      breadcrumb: $localize`:@@nav.studio:Estudio`,
      description: $localize`:@@studioPage.metaDescription:Estudio boutique de software en Córdoba, Argentina. Hablás con quien construye, acordamos el alcance antes de programar y dejamos código que se puede mantener.`,
    },
  },
  {
    path: 'contacto',
    loadComponent: () => import('./features/contact/contact-page').then((m) => m.ContactPage),
    title: $localize`:@@contactPage.metaTitle:Contacto: contanos sobre tu proyecto de software | ALANT`,
    data: {
      breadcrumb: $localize`:@@nav.contact:Contacto`,
      description: $localize`:@@contactPage.metaDescription:Contanos qué necesitás resolver: un sistema a medida, una integración, una automatización o una web. Te respondemos con preguntas concretas o próximos pasos.`,
    },
  },
  {
    path: '404',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
    title: $localize`:@@notFound.metaTitle:Página no encontrada — ALANT`,
    data: {
      notFound: true,
      description: $localize`:@@notFound.description:Esta dirección no corresponde a una página de ALANT. Volvé al inicio o explorá nuestros servicios.`,
    },
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
    title: $localize`:@@notFound.metaTitle:Página no encontrada — ALANT`,
    data: {
      notFound: true,
      description: $localize`:@@notFound.description:Esta dirección no corresponde a una página de ALANT. Volvé al inicio o explorá nuestros servicios.`,
    },
  },
];
