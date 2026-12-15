import { Component } from '@angular/core';

/**
 * Logo de ALANT (monograma y wordmark) para fondos oscuros.
 * Decorativo: el enlace que lo contiene aporta el nombre accesible.
 * El alto se define con `--logo-height` (mínimo 28 px).
 */
@Component({
  selector: 'app-logo',
  template: `<svg viewBox="0 0 323 100" fill="none" aria-hidden="true">
    <rect width="100" height="100" rx="22" fill="var(--color-surface)" />
    <path d="M22.4 80 45.2 20h9.6L77.6 80H67.4L50 33.2 32.6 80Z" fill="var(--color-offwhite)" />
    <path d="M40.64 56.6h18.72l2.82 7.8H37.82Z" fill="var(--color-mint)" />
    <g fill="var(--color-offwhite)">
      <path d="M124 73 141.48 27h7.36L166.32 73h-7.82L145.16 37.12 131.82 73Z" />
      <path d="M137.98 55.06h14.36l2.16 5.98h-18.68Z" />
      <path d="M170 27h7.36v38.64h21.16V73H170Z" />
      <path d="M199.9 73 217.38 27h7.36L242.22 73h-7.82L221.06 37.12 207.72 73Z" />
      <path d="M213.88 55.06h14.36l2.16 5.98h-18.68Z" />
      <path d="M245.9 27h8.28l21.16 34.13V27h7.36v46h-8.28L253.26 38.87V73h-7.36Z" />
      <path d="M286.84 27h35.88v7.36h-14.26V73h-7.36V34.36h-14.26Z" />
    </g>
  </svg>`,
  styles: `
    :host,
    svg {
      display: block;
    }
    svg {
      width: auto;
      height: var(--logo-height, 40px);
    }
  `,
})
export class Logo {}
