import { TestBed } from '@angular/core/testing';
import { Home } from './home';
import { provideRouter } from '@angular/router';

describe('Homepage navigation and contact', () => {
  it('answers what, for whom and how to contact, with working links', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelector('h1')?.textContent).toMatch(
      /Software a medida\s+que ordena tu operación/,
    );
    for (const link of page.querySelectorAll<HTMLAnchorElement>('a[href^="/#"]')) {
      expect(page.querySelector(new URL(link.href).hash)).not.toBeNull();
    }
    expect(
      [...page.querySelectorAll('.service-more')].map((link) => link.getAttribute('href')),
    ).toEqual(['/servicios#software', '/servicios#automatizacion', '/servicios#web']);
    expect(page.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(page.querySelector('.hero .cta')?.getAttribute('href')).toBe('/contacto');
    expect(page.querySelector('.closing a')?.getAttribute('href')).toBe('/contacto');

    // The hero strip leads each visitor to its own service card, software first.
    const needs = [...page.querySelectorAll<HTMLAnchorElement>('.capabilities a')];
    expect(needs.map((a) => a.getAttribute('href'))).toEqual([
      '/#sistemas',
      '/#automatizacion',
      '/#web',
    ]);
    expect(page.querySelectorAll('.service').length).toBe(3);
    const contactTypes = [...page.querySelectorAll('.service-link')].map((a) =>
      a.getAttribute('href'),
    );
    expect(contactTypes).toEqual([
      '/contacto?tipo=software',
      '/contacto?tipo=automatizacion',
      '/contacto?tipo=web',
    ]);

    // Service images are decorative (the card text describes them) and never imply working controls.
    const arts = page.querySelectorAll('.service-art');
    expect(arts.length).toBe(3);
    for (const art of arts) {
      expect(art.getAttribute('aria-hidden')).toBe('true');
      expect(art.querySelector('a, button, input')).toBeNull();
    }
    expect(page.querySelector('.hero .cta-ghost')?.getAttribute('href')).toBe('/#servicios');

    // Problems and FAQ answer the first questions before the contact panel.
    expect(page.querySelectorAll('.problem').length).toBe(4);
    expect(page.querySelectorAll('.faq-item dt').length).toBe(4);
    expect(page.querySelector('.closing .cta-line')?.getAttribute('href')).toBe('/#proceso');

    for (const id of ['inicio', 'servicios', 'soluciones', 'proceso', 'preguntas', 'contacto'])
      expect(page.querySelector(`#${id}`)).not.toBeNull();
    expect(page.querySelector('app-projects, #proyectos, app-project-card')).toBeNull();
  });
});
