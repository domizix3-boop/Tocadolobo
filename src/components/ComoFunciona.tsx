import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { passos } from '../lib/conteudo';
import { Pata } from './Icones';
import { Surge } from './Surge';

const TOTAL = 16;

/** Pegada que acende quando a rolagem chega até ela. */
function Pegada({ i, total, progresso, calmo, className }: { i: number; total: number; progresso: MotionValue<number>; calmo: boolean; className: string }) {
  const opacity = useTransform(progresso, [i / total, (i + 0.8) / total], [calmo ? 1 : 0.13, 1]);
  return (
    <m.span style={{ opacity }} className={`text-brasa ${className}`}>
      <Pata className="h-7 w-7" />
    </m.span>
  );
}

export function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null);
  const calmo = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'end 74%'] });

  return (
    <section id="como-funciona" tabIndex={-1} className="grao scroll-mt-14 bg-mata lg:scroll-mt-12">
      <div className="caixa pb-20 pt-14 md:max-lg:grid md:max-lg:grid-cols-[0.85fr_1fr] md:max-lg:gap-10 lg:pb-32 lg:pt-20">
        <Surge>
          <h2 className="titulo-secao max-w-[16ch]">Quatro passos até a casa ficar em paz.</h2>
        </Surge>
        <div aria-hidden="true" className="mt-14 hidden justify-between pr-2 lg:flex">
          {Array.from({ length: TOTAL }, (_, i) => (
            <Pegada key={i} i={i} total={TOTAL} progresso={scrollYProgress} calmo={calmo} className={`rotate-90 ${i % 2 ? 'translate-y-3' : '-translate-y-3'}`} />
          ))}
        </div>
        <ol ref={ref} className="mt-12 grid md:max-lg:mt-2 lg:mt-10 lg:grid-cols-4 lg:gap-x-8">
          {passos.map((p, i) => (
            <li key={p.titulo} className="relative min-h-[9.5rem] pl-16 last:min-h-0 lg:min-h-0 lg:pl-0">
              {/* no celular a trilha desce entre os números */}
              {i < passos.length - 1 && (
                <span aria-hidden="true" className="absolute left-0 top-[3.4rem] flex w-11 flex-col items-center gap-1 lg:hidden">
                  {[0, 1, 2].map((n) => (
                    <Pegada key={n} i={i * 3 + n} total={9} progresso={scrollYProgress} calmo={calmo} className={`rotate-180 scale-[0.68] ${n % 2 ? 'translate-x-2' : '-translate-x-2'}`} />
                  ))}
                </span>
              )}
              <span aria-hidden="true" className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-brasa font-titulo text-lg text-noite lg:static">
                {i + 1}
              </span>
              <Surge atraso={i * 0.08}>
                <h3 className="pt-1.5 text-2xl leading-tight lg:mt-5 lg:pt-0">{p.titulo}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-nevoa">{p.texto}</p>
              </Surge>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
