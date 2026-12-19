import { especialidades, whatsapp } from '../lib/conteudo';
import { Floresta } from './Floresta';
import { Foto } from './Foto';
import { WhatsApp } from './Icones';
import { Surge } from './Surge';

export function Especialidades() {
  return (
    <section id="especialidades" tabIndex={-1} className="claro grao scroll-mt-28 bg-osso text-noite">
      <div className="caixa">
        <Surge className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="titulo-secao max-w-[18ch]">O que anda tirando o sossego aí em casa?</h2>
          <p className="max-w-sm leading-relaxed text-casca">Toque no que mais parece com o seu cão. A conversa no WhatsApp já começa pelo assunto certo.</p>
        </Surge>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:auto-rows-[23.5rem] lg:grid-cols-4 lg:gap-4 xl:auto-rows-[20.5rem]">
          {especialidades.map((e, i) => {
            const grande = i === 0;
            return (
              <li key={e.titulo} className={grande ? 'sm:col-span-2 lg:row-span-2' : ''}>
                <Surge atraso={(i % 3) * 0.06} className="h-full">
                  <a
                    href={whatsapp(e.mensagem)}
                    target="_blank"
                    rel="noopener"
                    className={`cartao group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl text-osso lg:min-h-0 ${grande ? 'min-h-[27rem] bg-noite sm:min-h-[33rem]' : 'min-h-[22rem] bg-mata'}`}
                  >
                    {/* a foto ocupa só o alto do cartão: o texto nunca cobre a cara do cão */}
                    <span className={`absolute inset-x-0 top-0 block overflow-hidden ${grande ? 'h-[78%] lg:h-full' : 'h-[72%]'}`}>
                      <Foto nome={e.foto} larguras={e.larguras} alt={e.alt} posicao={e.posicao} sizes={grande ? '(max-width: 1023px) 100vw, 620px' : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 310px'} />
                      <span
                        aria-hidden="true"
                        className={`absolute -inset-px ${grande ? 'bg-[linear-gradient(to_top,#0E1611_0%,rgb(14_22_17/0.74)_22%,rgb(14_22_17/0)_48%)]' : 'bg-[linear-gradient(to_top,#172A1F_0%,rgb(23_42_31/0.7)_20%,rgb(23_42_31/0)_46%)]'}`}
                      />
                    </span>
                    <span aria-hidden="true" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-osso text-noite transition-colors duration-200 group-hover:bg-brasa">
                      <WhatsApp />
                    </span>
                    <span className="relative block p-5 lg:p-6">
                      <h3 className={`leading-tight ${grande ? 'text-3xl lg:text-4xl' : 'text-[1.35rem]'}`}>{e.titulo}</h3>
                      <span className={`mt-2 block leading-relaxed text-osso/85 ${grande ? 'max-w-sm' : 'text-[0.92rem]'}`}>{e.texto}</span>
                      <span className="sr-only">Conversar no WhatsApp</span>
                    </span>
                  </a>
                </Surge>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-10 lg:mt-12">
        <Floresta />
      </div>
    </section>
  );
}
