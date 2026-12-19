import { MENSAGEM_PADRAO, metodo, whatsapp } from '../lib/conteudo';
import { Foto } from './Foto';
import { WhatsApp } from './Icones';
import { Surge } from './Surge';

const numeros = [
  ['5,0', 'nota no Google'],
  ['40', 'avaliações'],
  ['1', 'família por vez'],
];

export function Sobre() {
  return (
    <section id="sobre" tabIndex={-1} className="claro grao bg-osso text-noite">
      <div className="caixa pb-20 pt-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
          <Surge>
            <h2 className="max-w-[24ch] text-[1.9rem] leading-[1.18] tracking-[-0.015em] sm:text-[2.25rem] lg:text-[2.5rem] xl:text-[2.9rem]">
              O Tiago vai até a sua casa, onde o seu cão vive e onde os problemas aparecem.{' '}
              <span className="text-casca">Ele não treina só o cão: ensina pais e filhos a se comunicarem com ele.</span>
            </h2>
          </Surge>
          <Surge atraso={0.1}>
            <dl className="flex divide-x divide-noite/15">
              {numeros.map(([n, rotulo]) => (
                <div key={rotulo} className="flex flex-1 flex-col-reverse justify-end px-4 first:pl-0 last:pr-0">
                  <dt className="mt-1 text-sm leading-snug text-casca">{rotulo}</dt>
                  <dd className="font-titulo text-3xl sm:text-4xl">{n}</dd>
                </div>
              ))}
            </dl>
          </Surge>
        </div>

        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[1fr_2.4fr] lg:gap-14">
          <Surge className="lg:pt-10">
            <h3 className="max-w-[12ch] text-3xl leading-tight sm:text-4xl">Recompensa no lugar da bronca.</h3>
            <p className="mt-4 max-w-sm leading-relaxed text-casca">
              No reforço positivo, o cão aprende porque vale a pena acertar. Isso constrói confiança entre vocês, em vez de medo.
            </p>
            <a href={whatsapp(MENSAGEM_PADRAO)} target="_blank" rel="noopener" className="botao mt-7 bg-mata text-osso hover:bg-noite">
              <WhatsApp /> Contar o meu caso
            </a>
          </Surge>
          <ul className="grid gap-8 sm:grid-cols-3 sm:gap-5">
            {metodo.map((item, i) => (
              <li key={item.titulo} className={['', 'sm:mt-16', 'sm:mt-8'][i]}>
                <Surge janela atraso={i * 0.08}>
                  <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-noite/10 sm:aspect-[3/4]">
                    <Foto nome={item.foto} larguras={item.larguras} alt={item.alt} posicao={item.posicao} sizes="(max-width: 639px) 100vw, 280px" />
                  </div>
                </Surge>
                <h4 className="mt-4 font-titulo text-xl">{item.titulo}</h4>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-casca">{item.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
