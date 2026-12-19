import { MENSAGEM_PADRAO, TELEFONE_FMT, creditosFotos, menu, whatsapp } from '../lib/conteudo';
import { navegar } from '../lib/rolagem';
import { Marca } from './Icones';

const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:text-brasa hover:underline';

export function Rodape() {
  return (
    <footer id="rodape" className="bg-noite pb-28 pt-16 sm:pb-10">
      <div className="caixa">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-3 font-titulo text-2xl leading-tight">
              <Marca className="h-12 w-11 shrink-0" /> Toca do Lobo Adestramento
            </p>
            <p className="mt-4 max-w-xs leading-relaxed text-nevoa">Adestramento de cães em domicílio, com reforço positivo. Curitiba, PR.</p>
          </div>
          <ul>
            {menu.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} onClick={(e) => navegar(e, i.id)} className={link}>
                  {i.nome}
                </a>
              </li>
            ))}
          </ul>
          <div>
            <p className="text-nevoa">WhatsApp</p>
            <a href={whatsapp(MENSAGEM_PADRAO)} target="_blank" rel="noopener" className={`${link} font-titulo text-xl`}>
              {TELEFONE_FMT}
            </a>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="mt-14 whitespace-nowrap font-titulo text-[calc((100vw-3rem)/6.45)] leading-none text-mata before:content-['Toca_do_Lobo'] sm:text-[calc((100vw-4.5rem)/6.45)] xl:text-[11.8rem]"
        />
        <div className="mt-6 border-t border-osso/15 pt-5 text-xs leading-relaxed text-nevoa">
          <p>© 2026 Toca do Lobo Adestramento. Todos os direitos reservados.</p>
          <p className="mt-2">
            Fotos: Unsplash e Wikimedia Commons, recortadas e com ajuste de cor:{' '}
            {creditosFotos.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-osso">
                  {c.nome}
                </a>{' '}
                (
                <a href={c.licencaUrl} target="_blank" rel="noopener license" className="whitespace-nowrap underline underline-offset-2 hover:text-osso">
                  {c.licenca}
                </a>
                ){i < creditosFotos.length - 1 ? ', ' : '.'}
              </span>
            ))}{' '}
            Mapa: IBGE e{' '}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-osso">
              © colaboradores do OpenStreetMap
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
