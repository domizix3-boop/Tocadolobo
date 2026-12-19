import { m, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const curva = [0.23, 1, 0.32, 1] as const;
const subir = { de: { opacity: 0, transform: 'translateY(28px)' }, para: { opacity: 1, transform: 'translateY(0px)' } };
// A janela nunca começa fechada: com área visível zero o navegador não carrega imagens lazy.
const abrir = { de: { opacity: 0, clipPath: 'inset(16% 12% 16% 12% round 24px)' }, para: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' } };

/** Revela o conteúdo quando entra na tela. `janela` abre uma foto do centro para as bordas. */
export function Surge({ children, atraso = 0, className, janela = false }: { children: ReactNode; atraso?: number; className?: string; janela?: boolean }) {
  const calmo = useReducedMotion();
  const { de, para } = janela ? abrir : subir;
  return (
    <m.div
      data-reveal
      className={className}
      initial={de}
      whileInView={para}
      viewport={{ once: true, amount: 0.2 }}
      transition={calmo ? { duration: 0 } : { duration: janela ? 0.95 : 0.6, delay: atraso, ease: curva }}
    >
      {children}
    </m.div>
  );
}
