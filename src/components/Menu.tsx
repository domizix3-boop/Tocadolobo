import { AnimatePresence, m } from 'framer-motion';
import { Menu as Barras, X } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { MENSAGEM_PADRAO, menu, whatsapp } from '../lib/conteudo';
import { navegar, travarRolagem } from '../lib/rolagem';
import { Marca, WhatsApp } from './Icones';

export function Menu() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const sentinela = document.getElementById('topo-sentinela');
    if (!sentinela) return;
    const o = new IntersectionObserver(([e]) => setRolou(!e.isIntersecting));
    o.observe(sentinela);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (!aberto) return;
    travarRolagem(true);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    const larga = matchMedia('(min-width: 1024px)');
    const fechar = () => larga.matches && setAberto(false);
    addEventListener('keydown', esc);
    larga.addEventListener('change', fechar);
    return () => {
      travarRolagem(false);
      removeEventListener('keydown', esc);
      larga.removeEventListener('change', fechar);
    };
  }, [aberto]);

  const ir = (e: MouseEvent, id: string) => {
    if (aberto) {
      setAberto(false);
      travarRolagem(false);
    }
    navegar(e, id);
  };

  const solido = rolou || aberto;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 sm:pt-6">
      <nav
        aria-label="Principal"
        className={`pointer-events-auto mx-auto flex max-w-[77rem] items-center justify-between gap-4 whitespace-nowrap rounded-full p-2 transition-[background-color,box-shadow] duration-300 ${
          solido ? 'bg-noite shadow-[0_12px_32px_-14px_rgb(0_0_0/0.7)]' : 'bg-transparent'
        }`}
      >
        <a href="#inicio" onClick={(e) => ir(e, 'inicio')} className={`flex min-h-11 items-center gap-2.5 rounded-full pr-3 font-titulo text-xl transition-transform duration-300 ease-saida ${solido ? 'translate-x-2' : ''}`}>
          <Marca className="h-10 w-9" />
          Toca do Lobo
        </a>
        <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
          {menu.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                onClick={(e) => ir(e, i.id)}
                className="relative inline-flex min-h-11 items-center text-[0.95rem] font-medium after:absolute after:inset-x-0 after:bottom-2 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-brasa after:transition-transform after:duration-200 after:ease-saida hover:after:scale-x-100"
              >
                {i.nome}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {/* no topo o botão principal é o do hero; este só acende quando o hero sai de cena */}
          <a href={whatsapp(MENSAGEM_PADRAO)} target="_blank" rel="noopener" className={`botao hidden !min-h-11 sm:inline-flex ${solido ? 'botao-brasa' : 'botao-linha bg-noite/50'}`}>
            <WhatsApp className="h-[1.1rem] w-[1.1rem]" /> Fale com o Tiago
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-osso/30 bg-noite/60 transition-transform duration-150 active:scale-95 lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <X size={20} aria-hidden="true" /> : <Barras size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {aberto && (
          <m.div
            id="menu-movel"
            initial={{ opacity: 0, transform: 'translateY(-10px) scale(0.97)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={{ opacity: 0, transform: 'translateY(-6px) scale(0.98)', transition: { duration: 0.14 } }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-[77rem] origin-top-right rounded-3xl bg-noite p-4 shadow-2xl lg:hidden"
          >
            <ul>
              {menu.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} onClick={(e) => ir(e, i.id)} className="flex min-h-[3.25rem] items-center px-3 font-titulo text-2xl">
                    {i.nome}
                  </a>
                </li>
              ))}
            </ul>
            <a href={whatsapp(MENSAGEM_PADRAO)} target="_blank" rel="noopener" className="botao botao-brasa mt-3 w-full">
              <WhatsApp /> Fale com o Tiago
            </a>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
