import { LazyMotion, domAnimation } from 'framer-motion';
import { useEffect } from 'react';
import { Area } from './components/Area';
import { BotaoFixo } from './components/BotaoFixo';
import { ComoFunciona } from './components/ComoFunciona';
import { Contato } from './components/Contato';
import { Cortina } from './components/Cortina';
import { Depoimentos } from './components/Depoimentos';
import { Especialidades } from './components/Especialidades';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Rodape } from './components/Rodape';
import { Sobre } from './components/Sobre';
import { AoChegarPerto } from './lib/hidratacao';
import { ligarRolagemSuave } from './lib/rolagem';

/** Sem estado aqui, de propósito: o App não pode renderizar de novo (motivo em lib/hidratacao.tsx). */
export default function App() {
  useEffect(() => {
    document.documentElement.dataset.pronto = ''; // desliga a rede de segurança do index.html
    return ligarRolagemSuave();
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <div id="topo-sentinela" aria-hidden="true" className="absolute left-0 top-0 h-16 w-px" />
      <a href="#conteudo" className="sr-only z-50 rounded-full bg-brasa px-5 py-3 font-semibold text-noite focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Ir para o conteúdo
      </a>
      <Menu />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <AoChegarPerto id="sobre">
          <Sobre />
        </AoChegarPerto>
        <AoChegarPerto id="especialidades">
          <Especialidades />
        </AoChegarPerto>
        <AoChegarPerto id="como-funciona">
          <ComoFunciona />
        </AoChegarPerto>
        <AoChegarPerto id="depoimentos">
          <Depoimentos />
        </AoChegarPerto>
        <AoChegarPerto id="area">
          <Area />
        </AoChegarPerto>
        <AoChegarPerto id="contato">
          <Contato />
        </AoChegarPerto>
      </main>
      <AoChegarPerto id="rodape">
        <Rodape />
      </AoChegarPerto>
      <BotaoFixo />
      <Cortina />
    </LazyMotion>
  );
}
