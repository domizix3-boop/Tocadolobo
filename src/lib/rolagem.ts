import type Lenis from 'lenis';
import type { MouseEvent } from 'react';

let lenis: Lenis | null = null;
const calmo = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const travada = () => document.documentElement.style.overflow === 'hidden';

/** Prepara o scroll suave, que só é baixado no primeiro uso do mouse (no toque, a rolagem do aparelho já é suave). */
export function ligarRolagemSuave() {
  const eventos = ['pointermove', 'wheel'] as const;
  let vivo = true;
  const ligar = async (e: Event) => {
    if (e instanceof PointerEvent && e.pointerType !== 'mouse') return;
    soltar();
    if (calmo()) return;
    const { default: Lenis } = await import('lenis');
    if (!vivo) return;
    lenis = new Lenis({ autoRaf: true, lerp: 0.11 });
    if (travada()) lenis.stop();
  };
  const soltar = () => eventos.forEach((n) => removeEventListener(n, ligar));
  eventos.forEach((n) => addEventListener(n, ligar, { passive: true }));
  return () => {
    vivo = false;
    soltar();
    lenis?.destroy();
    lenis = null;
  };
}

export function travarRolagem(travar: boolean) {
  if (travar) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = travar ? 'hidden' : '';
}

/** Salta para uma seção (sem animar o caminho; quem anima é a cortina). */
export function irPara(id: string) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  // o Lenis ignora scroll-margin: sem este desconto o título pararia atrás do menu fixo
  if (lenis) lenis.scrollTo(alvo, { immediate: true, force: true, offset: -parseFloat(getComputedStyle(alvo).scrollMarginTop) });
  else alvo.scrollIntoView();
  history.replaceState(null, '', `#${id}`);
  alvo.focus({ preventScroll: true });
}

let cobrir: ((id: string) => void) | null = null;

/** A cortina se apresenta aqui; a partir daí os links do menu passam por ela. */
export function ligarCortina(f: (id: string) => void) {
  cobrir = f;
  return () => {
    cobrir = null;
  };
}

/** Com o mouse ou o dedo há transição; com o teclado (detail 0) ou movimento reduzido, vai direto. */
export function navegar(e: MouseEvent, id: string) {
  e.preventDefault();
  if (!cobrir || e.detail === 0 || calmo()) irPara(id);
  else cobrir(id);
}
