import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { irPara, ligarCortina } from '../lib/rolagem';
import { Marca } from './Icones';

const curva = [0.77, 0, 0.175, 1] as const;
const estados = {
  fora: { transform: 'translateY(100%)' },
  cobre: { transform: 'translateY(0%)', transition: { duration: 0.46, ease: curva } },
  sai: { transform: 'translateY(-100%)', transition: { duration: 0.52, ease: curva } },
};

/** Transição entre seções: um morro verde sobe, cobre a tela, a página muda por trás e ele segue subindo. */
export function Cortina() {
  const [destino, setDestino] = useState<string | null>(null);
  useEffect(() => ligarCortina(setDestino), []);

  const aoCobrir = () => {
    if (destino) irPara(destino);
    setDestino(null);
  };

  return (
    <AnimatePresence>
      {destino && (
        <m.div
          key="cortina"
          data-cortina
          aria-hidden="true"
          className="fixed inset-x-[-12vw] top-[-15vh] z-50 grid h-[130vh] place-items-center bg-mata"
          style={{ borderRadius: '50% / 11vh' }}
          variants={estados}
          initial="fora"
          animate="cobre"
          exit="sai"
          onAnimationComplete={(estado) => estado === 'cobre' && aoCobrir()}
        >
          <Marca className="h-20 w-[4.6rem]" />
        </m.div>
      )}
    </AnimatePresence>
  );
}
