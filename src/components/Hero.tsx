import { AnimatePresence, m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { useRef, useState, type PointerEvent } from 'react';
import { MENSAGEM_PADRAO, queixas, whatsapp } from '../lib/conteudo';
import { WhatsApp } from './Icones';

const MOLA = { stiffness: 55, damping: 18, mass: 0.6 };
const VAZIO = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const enquadre = 'h-full w-full object-cover object-top md:object-[50%_22%]';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const calmo = useReducedMotion();
  const [escolha, setEscolha] = useState<number | null>(null);
  const mensagem = escolha === null ? MENSAGEM_PADRAO : queixas[escolha].mensagem;

  // Profundidade: na rolagem o fundo atrasa mais que o lobo; com o mouse, o que está perto anda mais.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yFundo = useTransform(scrollYProgress, [0, 1], [0, calmo ? 0 : 130]);
  const yLobo = useTransform(scrollYProgress, [0, 1], [0, calmo ? 0 : 40]);
  const ponteiro = useMotionValue(0);
  const suave = useSpring(ponteiro, MOLA);
  const xFundo = useTransform(suave, (v) => v * -5);
  const xLobo = useTransform(suave, (v) => v * -20);
  const mover = (e: PointerEvent) => {
    if (!calmo && e.pointerType === 'mouse') ponteiro.set((e.clientX / innerWidth) * 2 - 1);
  };

  return (
    <section id="inicio" ref={ref} tabIndex={-1} className="bg-osso p-2 sm:p-3" onPointerMove={mover} onPointerLeave={() => ponteiro.set(0)}>
      <div className="flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-[1.75rem] bg-noite sm:min-h-[calc(100svh-1.5rem)] lg:rounded-[2.25rem]">
        <div className="relative flex flex-1 flex-col justify-end overflow-hidden bg-mata md:bg-noite">
          <div role="img" aria-label="Lobo cinzento atento sob os galhos de um pinheiro" className="absolute inset-x-0 top-0 h-[66%] md:-inset-x-6 md:-bottom-2 md:h-auto">
            <m.div className="absolute inset-0" style={{ x: xFundo, y: yFundo }}>
              <picture>
                <source media="(max-width: 767px)" type="image/avif" srcSet="/img/lobo-retrato-480.avif 480w, /img/lobo-retrato-750.avif 750w, /img/lobo-retrato-900.avif 900w" sizes="100vw" />
                <source media="(max-width: 767px)" srcSet="/img/lobo-retrato-480.webp 480w, /img/lobo-retrato-750.webp 750w, /img/lobo-retrato-900.webp 900w" sizes="100vw" />
                <source type="image/avif" srcSet="/img/lobo-fundo-900.avif 900w, /img/lobo-fundo-1580.avif 1580w" sizes="100vw" />
                <img src="/img/lobo-fundo-1580.webp" srcSet="/img/lobo-fundo-900.webp 900w, /img/lobo-fundo-1580.webp 1580w" sizes="100vw" alt="" {...{ fetchpriority: 'high' }} className={`assenta ${enquadre}`} />
              </picture>
            </m.div>
            {/* segunda camada: só o lobo, recortado do fundo (no celular a foto já vem inteira) */}
            <m.div className="absolute inset-0 hidden md:block" style={{ x: xLobo, y: yLobo }}>
              <picture>
                <source media="(max-width: 767px)" srcSet={VAZIO} />
                <img src="/img/lobo-recorte-1580.webp" srcSet="/img/lobo-recorte-900.webp 900w, /img/lobo-recorte-1580.webp 1580w" sizes="100vw" alt="" className={`emerge ${enquadre}`} />
              </picture>
            </m.div>
          </div>
          {/* véus só onde há texto */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[66.5%] bg-[linear-gradient(to_top,#172A1F_0%,rgb(23_42_31/0.82)_16%,rgb(23_42_31/0)_46%)] md:inset-0 md:h-auto md:bg-[linear-gradient(90deg,rgb(14_22_17/0.93)_0%,rgb(14_22_17/0.72)_36%,rgb(14_22_17/0)_66%)]" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-noite/75 to-transparent" />

          <div className="caixa relative pb-5 pt-28 md:pb-8 lg:pb-10">
            <h1 className="entra text-[clamp(1.7rem,8.8vw,2.75rem)] leading-[1.06] tracking-[-0.025em] sm:max-w-[11ch] sm:text-[3.75rem] sm:leading-[1.04] lg:text-[min(5.25rem,9.2svh)] 2xl:text-[min(6.5rem,9.2svh)]">
              Um cão equilibrado começa em casa.
            </h1>
            <p className="entra mt-3 max-w-md leading-relaxed text-osso/90 sm:mt-4 sm:text-lg 2xl:max-w-lg 2xl:text-xl" style={{ animationDelay: '90ms' }}>
              Adestramento em domicílio em Curitiba, com reforço positivo. Você e seu cão voltam a se entender, sem bronca.
            </p>
            <ul className="entra mt-4 flex flex-wrap gap-2.5 text-sm font-medium sm:mt-5 max-sm:[@media(max-height:600px)]:hidden" style={{ animationDelay: '170ms' }}>
              <li className="flex items-center gap-2 rounded-full bg-noite/75 px-4 py-2">
                <Star size={15} className="fill-brasa text-brasa" aria-hidden="true" /> 5,0 no Google, 40 avaliações
              </li>
              <li className="hidden items-center gap-2 rounded-full bg-noite/75 px-4 py-2 sm:flex">
                <MapPin size={15} className="text-brasa" aria-hidden="true" /> Uberaba, Curitiba
              </li>
            </ul>
          </div>
        </div>

        {/* a pessoa diz o que acontece e vê a mensagem que vai enviar */}
        <div className="entra relative bg-noite py-4 lg:py-5" style={{ animationDelay: '260ms' }}>
          <div className="caixa grid gap-3.5 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8">
            <div className="min-w-0">
              <p aria-live="polite" className="grid min-h-[2.6rem] items-end text-sm leading-snug lg:min-h-0 lg:text-[0.95rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={escolha ?? 'inicio'}
                    initial={{ opacity: 0, filter: 'blur(3px)', transform: 'translateY(6px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)', transform: 'translateY(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(3px)', transition: { duration: 0.1 } }}
                    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                  >
                    {escolha === null ? (
                      <>
                        <strong className="block font-semibold lg:inline">O que acontece aí?</strong> <span className="text-nevoa">Escolha e a mensagem já sai pronta.</span>
                      </>
                    ) : (
                      <>
                        <span className="text-nevoa">Vai assim:</span> <strong className="font-semibold text-faisca">“{mensagem}”</strong>
                      </>
                    )}
                  </m.span>
                </AnimatePresence>
              </p>
              <div role="group" aria-label="O que acontece aí?" className="trilho -mx-5 mt-2.5 flex gap-2 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                {queixas.map((q, i) => (
                  <button
                    key={q.curto}
                    type="button"
                    aria-pressed={escolha === i}
                    onClick={() => setEscolha(escolha === i ? null : i)}
                    className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium sm:px-3.5 xl:px-4 transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] ${
                      escolha === i ? 'border-osso bg-osso text-noite' : 'border-osso/25 hover:border-brasa'
                    }`}
                  >
                    {q.curto}
                  </button>
                ))}
              </div>
            </div>
            <a href={whatsapp(mensagem)} target="_blank" rel="noopener" className="botao botao-brasa w-full sm:w-fit sm:px-8">
              <WhatsApp /> Fale com o Tiago
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
