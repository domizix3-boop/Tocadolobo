import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MENSAGEM_PADRAO, TELEFONE_FMT, whatsapp } from '../lib/conteudo';
import { Foto } from './Foto';
import { WhatsApp } from './Icones';
import { Surge } from './Surge';

export function Contato() {
  const ref = useRef<HTMLDivElement>(null);
  const calmo = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], calmo ? ['0%', '0%'] : ['-8%', '8%']);

  return (
    <section id="contato" tabIndex={-1} className="bg-noite p-2 sm:p-3">
      <div ref={ref} className="relative isolate overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem]">
        <m.div className="absolute -inset-y-[10%] inset-x-0 -z-10" style={{ y }}>
          <Foto nome="araucarias" larguras={[750, 1280]} alt="Araucárias na neblina dourada" sizes="100vw" className="object-[68%_50%] md:object-[50%_38%]" />
        </m.div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgb(22_20_10/0.6)] md:bg-[radial-gradient(ellipse_50%_72%_at_50%_50%,rgb(22_20_10/0.7)_0%,rgb(22_20_10/0.62)_52%,rgb(22_20_10/0.24)_100%)]" />
        <Surge className="caixa flex min-h-[37rem] flex-col items-center justify-center py-20 text-center lg:min-h-[44rem]">
          <h2 className="max-w-[14ch] text-[2.4rem] leading-[1.06] tracking-[-0.02em] sm:text-[3.75rem] lg:text-[4.5rem]">Vamos conversar sobre o seu cão?</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">As vagas por semana são limitadas, porque cada atendimento é individual e em domicílio.</p>
          <a href={whatsapp(MENSAGEM_PADRAO)} target="_blank" rel="noopener" className="botao botao-brasa mt-9 !min-h-16 w-full max-w-sm !text-lg">
            <WhatsApp className="h-6 w-6" /> Chamar no WhatsApp
          </a>
          <p className="mt-5 text-lg font-semibold tabular-nums">{TELEFONE_FMT}</p>
          <p className="mt-1">Horário flexível, inclusive fins de semana.</p>
        </Surge>
      </div>
    </section>
  );
}
