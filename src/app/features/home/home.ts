import { Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { useMotion } from '../../core/motion/motion-runtime';
import { mountReveals } from '../../core/motion/reveal';
import { Arrow } from '../../shared/arrow/arrow';
import { ProcessSteps } from '../../shared/process-steps/process-steps';
import { Showcase } from './showcase/showcase';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Arrow, Showcase, ProcessSteps],
  templateUrl: './home.html',
  styleUrls: ['./home.css', './home-sections.css'],
})
export class Home {
  // Situaciones habituales, ilustrativas: no son casos de clientes.
  readonly problems = [
    {
      title: $localize`:@@home.problem1.title:Información repartida en planillas`,
      answer: $localize`:@@home.problem1.answer:Un sistema propio que centraliza datos, permisos y reportes.`,
    },
    {
      title: $localize`:@@home.problem2.title:Sistemas que no comparten datos`,
      answer: $localize`:@@home.problem2.answer:Integramos tu ERP, CRM, ecommerce y pagos para que la información viaje sola.`,
    },
    {
      title: $localize`:@@home.problem3.title:Tareas manuales que se repiten`,
      answer: $localize`:@@home.problem3.answer:Automatizamos los pasos repetitivos y sumamos IA solo donde aporta.`,
    },
    {
      title: $localize`:@@home.problem4.title:Una herramienta que quedó chica`,
      answer: $localize`:@@home.problem4.answer:Modernizamos o reemplazamos el software que ya no acompaña tu operación.`,
    },
  ];

  readonly principles = [
    {
      title: $localize`:@@home.principle2.title:Alcance claro antes de empezar`,
      text: $localize`:@@home.principle2.text:Antes de escribir código acordamos qué se construye, en qué orden y qué vas a recibir.`,
      icon: 'M3 5h14M3 10h9M3 15h11',
    },
    {
      title: $localize`:@@home.principle5.title:Avances que podés probar`,
      text: $localize`:@@home.principle5.text:Trabajamos por etapas: en cada entrega revisás funcionalidad real, no presentaciones.`,
      icon: 'M4 10.5l4 4 8-9',
    },
    {
      title: $localize`:@@home.principle1.title:Hablás con quien construye`,
      text: $localize`:@@home.principle1.text:Las decisiones técnicas las toma quien después escribe el código, sin intermediarios.`,
      icon: 'M7 4a3 3 0 1 1 0 6a3 3 0 1 1 0-6M13 10a3 3 0 1 1 0 6a3 3 0 1 1 0-6M9.3 9.3l1.6 1.6',
    },
    {
      title: $localize`:@@home.principle3.title:Software que se puede mantener`,
      text: $localize`:@@home.principle3.text:Código documentado y ordenado, para que tu sistema pueda crecer con tu empresa.`,
      icon: 'M7 5l-4 5 4 5M13 5l4 5-4 5',
    },
  ];

  readonly faq = [
    {
      question: $localize`:@@home.faq1.q:¿Cuánto cuesta un proyecto?`,
      answer: $localize`:@@home.faq1.a:Depende del alcance. Después de entender tu necesidad te enviamos una propuesta con alcance, etapas y costo, antes de empezar.`,
    },
    {
      question: $localize`:@@home.faq2.q:¿Cuánto tarda?`,
      answer: $localize`:@@home.faq2.a:Lo definimos en la propuesta. Trabajamos por etapas para que tengas una primera versión útil lo antes posible.`,
    },
    {
      question: $localize`:@@home.faq3.q:¿Pueden trabajar con los sistemas que ya uso?`,
      answer: $localize`:@@home.faq3.a:Cuando el sistema lo permite, nos conectamos por API, archivos o base de datos. Si algo no es viable, te lo decimos desde el inicio.`,
    },
    {
      question: $localize`:@@home.faq4.q:¿Qué pasa después de la entrega?`,
      answer: $localize`:@@home.faq4.a:Podemos acompañarte con mantenimiento, soporte y nuevas mejoras a medida que tu empresa lo necesite.`,
    },
  ];

  constructor() {
    useMotion(inject(ElementRef<HTMLElement>), mountReveals);
  }
}
