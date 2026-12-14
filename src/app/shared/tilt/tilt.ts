import { Directive, effect, ElementRef, inject } from '@angular/core';
import { MotionPreferences } from '../../core/motion/motion-preferences';

const limitar = (v: number) => Math.min(1, Math.max(-1, v));

/**
 * Inclinación 3D de una imagen: sigue al puntero y al scroll mientras está en pantalla.
 * Solo escribe variables CSS en el host (--rx, --ry, --gx, --gy); la transformación la decide el CSS
 * del componente. Con movimiento reducido no escucha nada y las variables quedan sin definir.
 */
@Directive({ selector: '[appTilt]' })
export class Tilt {
  private readonly el: HTMLElement = inject(ElementRef).nativeElement;
  private readonly motion = inject(MotionPreferences);

  constructor() {
    effect((onCleanup) => {
      if (!this.motion.ready() || this.motion.reduced()) return;
      onCleanup(this.iniciar());
    });
  }

  private iniciar(): () => void {
    const el = this.el;
    const meta = { x: 0, y: 0 };
    const actual = { x: 0, y: 0, s: 0 };
    let visible = false;
    let cuadro = 0;

    const alMover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      meta.x = limitar(((e.clientX - r.left) / r.width) * 2 - 1);
      meta.y = limitar(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const alSalir = () => {
      meta.x = meta.y = 0;
    };

    const paso = () => {
      cuadro = visible ? requestAnimationFrame(paso) : 0;
      const r = el.getBoundingClientRect();
      // -1 cuando la imagen entra por abajo, 0 en el centro de la pantalla, 1 al salir por arriba.
      const scroll = limitar((innerHeight / 2 - (r.top + r.height / 2)) / innerHeight);
      actual.x += (meta.x - actual.x) * 0.08;
      actual.y += (meta.y - actual.y) * 0.08;
      actual.s += (scroll - actual.s) * 0.2;
      el.style.setProperty('--rx', `${(actual.s * 7 - actual.y * 5).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(actual.x * 7 - actual.s * 4).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(50 + actual.x * 35).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(35 + actual.y * 25 - actual.s * 15).toFixed(1)}%`);
    };

    const observador = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      if (visible && !cuadro) cuadro = requestAnimationFrame(paso);
    });
    observador.observe(el);
    addEventListener('pointermove', alMover, { passive: true });
    document.documentElement.addEventListener('pointerleave', alSalir);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(cuadro);
      removeEventListener('pointermove', alMover);
      document.documentElement.removeEventListener('pointerleave', alSalir);
      for (const v of ['--rx', '--ry', '--gx', '--gy']) el.style.removeProperty(v);
    };
  }
}
