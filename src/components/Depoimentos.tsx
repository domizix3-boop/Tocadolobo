import { Star } from 'lucide-react';
import { depoimentos } from '../lib/conteudo';
import { Google } from './Icones';
import { Surge } from './Surge';

export function Depoimentos() {
  return (
    <section id="depoimentos" tabIndex={-1} className="grao bg-noite">
      <div className="caixa pb-20 pt-24 lg:py-32">
        <Surge className="flex flex-col items-center text-center">
          <h2 className="titulo-secao max-w-[18ch]">Quem abriu a porta para o Tiago</h2>
          <p className="mt-7 inline-flex items-center gap-3 rounded-full bg-osso py-2.5 pl-4 pr-5 font-semibold text-noite">
            <Google className="h-6 w-6" />
            <span className="flex flex-wrap items-center gap-x-1.5 text-left leading-snug">
              5,0
              <Star size={16} className="fill-[#B9741A] text-[#B9741A]" role="img" aria-label="estrelas" />
              no Google — 40 avaliações
            </span>
          </p>
        </Surge>
        <ul className="mt-12 grid items-start gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:pb-10">
          {depoimentos.map((d, i) => (
            <li key={d.destaque} className={i % 2 ? 'lg:translate-y-10' : ''}>
              <Surge atraso={i * 0.07}>
                <figure className="cartao rounded-3xl bg-mata p-6 lg:p-7">
                  <figcaption>
                    <h3 className="text-[1.35rem] leading-snug text-faisca lg:text-[1.3rem]">{d.destaque}</h3>
                  </figcaption>
                  <blockquote className="mt-3 text-[1.05rem] leading-relaxed">“{d.texto}”</blockquote>
                </figure>
              </Surge>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
