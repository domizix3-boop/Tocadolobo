import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

/** [posição %, altura %, espelhada, escondida no celular] */
type Arvore = readonly [number, number, boolean, boolean];

const longe: Arvore[] = [[3, 54, false, false], [19, 44, true, true], [34, 58, false, false], [55, 49, true, false], [70, 60, true, true], [88, 52, false, false]];
const meio: Arvore[] = [[-4, 70, true, false], [25, 62, false, true], [46, 72, true, false], [77, 66, false, false]];
const perto: Arvore[] = [[9, 88, false, false], [38, 72, true, true], [62, 94, false, false], [91, 80, true, true]];

const Fila = ({ arvores }: { arvores: Arvore[] }) => (
  <>
    {arvores.map(([esquerda, altura, espelho, some]) => (
      <span key={esquerda} className={`silhueta absolute bottom-[3%] ${some ? 'hidden sm:block' : ''}`} style={{ left: `${esquerda}%`, height: `${altura}%`, transform: espelho ? 'translateX(-35%) scaleX(-1)' : 'translateX(-35%)' }} />
    ))}
  </>
);

const Morro = ({ d }: { d: string }) => (
  <>
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[26%] w-full" fill="currentColor">
      <path d={d} />
    </svg>
    {/* o morro continua para baixo: o parallax nunca deixa fresta */}
    <span className="absolute inset-x-0 top-full -mt-px h-24 bg-current" />
  </>
);

/** Passagem do claro para o escuro: mata de araucárias em três camadas, com a neblina entre elas. */
export function Floresta() {
  const ref = useRef<HTMLDivElement>(null);
  const calmo = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yLonge = useTransform(scrollYProgress, [0, 1], calmo ? [0, 0] : [-46, 70]);
  const yMeio = useTransform(scrollYProgress, [0, 1], calmo ? [0, 0] : [-20, 34]);

  return (
    <div ref={ref} aria-hidden="true" className="relative h-[clamp(14rem,32vw,29rem)] overflow-hidden">
      <m.div className="absolute inset-0 text-[#D2D8C6]" style={{ y: yLonge }}>
        <Fila arvores={longe} />
        <Morro d="M0 60C200 10 420 70 700 34s520-20 740 22v64H0z" />
      </m.div>
      <m.div className="absolute inset-0 text-[#94A68E]" style={{ y: yMeio }}>
        <Fila arvores={meio} />
        <Morro d="M0 40c240 50 380-20 660 22s480 30 780-26v84H0z" />
      </m.div>
      <div className="absolute inset-0 text-mata">
        <Fila arvores={perto} />
        <Morro d="M0 84c180-46 360-30 560-6s420 22 600-14 220-8 280 4v54H0z" />
        <span className="absolute inset-x-0 -bottom-px h-1 bg-mata" />
      </div>
    </div>
  );
}
