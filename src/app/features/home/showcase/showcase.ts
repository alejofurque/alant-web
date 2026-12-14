import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Arrow } from '../../../shared/arrow/arrow';
import { Escultura } from '../escultura/escultura';

interface ShowcaseService {
  id: string;
  index: string;
  /** Base de las imágenes en /servicios (640, 1000 y 1600 px de ancho). */
  art: string;
  contactType: string;
  name: string;
  /** Una línea para la franja del hero. */
  summary: string;
  title: string;
  lede: string;
  items: string[];
  cta: string;
}

@Component({
  selector: 'app-showcase',
  imports: [RouterLink, Arrow, Escultura],
  templateUrl: './showcase.html',
  styleUrl: './showcase.css',
})
export class Showcase {
  readonly promises = [
    $localize`:@@showcase.promise2:Alcance claro antes de programar`,
    $localize`:@@showcase.promise1:Hablás con quien construye`,
    $localize`:@@showcase.promise3:Código documentado y mantenible`,
  ];

  // Software primero: el sitio se posiciona como estudio de ingeniería, no como agencia web.
  readonly services: ShowcaseService[] = [
    {
      id: 'sistemas',
      index: '01',
      art: 'sistemas',
      contactType: 'software',
      name: $localize`:@@showcase.system.name:Software a medida`,
      summary: $localize`:@@showcase.system.summary:Sistemas de gestión, portales y herramientas internas para tu operación.`,
      title: $localize`:@@showcase.system.title:Un sistema propio, pensado para cómo trabajás.`,
      lede: $localize`:@@showcase.system.lede:Sistemas de gestión, portales y herramientas internas que reemplazan planillas dispersas y le dan a tu equipo un solo lugar para trabajar.`,
      items: [
        $localize`:@@showcase.system.item1:Sistemas de gestión`,
        $localize`:@@showcase.system.item2:Portales para clientes y proveedores`,
        $localize`:@@showcase.system.item4:Paneles de seguimiento y productos digitales`,
      ],
      cta: $localize`:@@showcase.system.cta:Quiero un sistema a medida`,
    },
    {
      id: 'automatizacion',
      index: '02',
      art: 'automatizacion',
      contactType: 'automatizacion',
      name: $localize`:@@showcase.flow.name:Integraciones y automatización`,
      summary: $localize`:@@showcase.flow.summary:ERP, CRM, ecommerce, pagos y WhatsApp conectados, con IA donde aporta.`,
      title: $localize`:@@showcase.flow.title:Que las tareas repetitivas se hagan solas.`,
      lede: $localize`:@@showcase.flow.lede:Conectamos las herramientas que ya usás y automatizamos los pasos manuales. Sumamos inteligencia artificial cuando aporta un beneficio real, con control humano donde importa.`,
      items: [
        $localize`:@@showcase.flow.item1:Integración entre sistemas y plataformas`,
        $localize`:@@showcase.flow.item2:Flujos de pedidos, documentos y mensajes`,
        $localize`:@@showcase.flow.item3:Asistentes con IA sobre información autorizada`,
      ],
      cta: $localize`:@@showcase.flow.cta:Quiero automatizar procesos`,
    },
    {
      id: 'web',
      index: '03',
      art: 'web',
      contactType: 'web',
      name: $localize`:@@showcase.web.name:Desarrollo web`,
      summary: $localize`:@@showcase.web.summary:Sitios corporativos claros, rápidos y preparados para buscadores.`,
      title: $localize`:@@showcase.web.title:Una web a la altura de tu empresa.`,
      lede: $localize`:@@showcase.web.lede:Sitios corporativos que explican con claridad qué hacés, transmiten confianza y facilitan que te contacten.`,
      items: [
        $localize`:@@showcase.web.item1:Sitios corporativos`,
        $localize`:@@showcase.web.item3:Formularios, reservas y consultas`,
        $localize`:@@showcase.web.item5:Rápidos, accesibles y preparados para buscadores`,
      ],
      cta: $localize`:@@showcase.web.cta:Quiero una web profesional`,
    },
  ];
}
