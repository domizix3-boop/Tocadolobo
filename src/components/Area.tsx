import { m, useReducedMotion } from 'framer-motion';
import { Clock, Home } from 'lucide-react';
import { whatsapp } from '../lib/conteudo';
import { mapa } from '../lib/mapa';
import { WhatsApp } from './Icones';
import { Surge } from './Surge';

/** Contorno real de Curitiba: desenha-se ao entrar na tela e acende o Uberaba. */
function Mapa() {
  const calmo = useReducedMotion();
  const t = (duration: number, delay: number) => (calmo ? { duration: 0 } : { duration, delay, ease: [0.23, 1, 0.32, 1] as const });
  const [cx, cy] = mapa.centro;
  const [ux, uy] = mapa.base;
  return (
    <m.svg viewBox={`0 0 480 ${mapa.altura}`} className="w-full overflow-hidden rounded-3xl" role="img" aria-label="Mapa de Curitiba com o bairro Uberaba, base do atendimento, em destaque" initial="fora" whileInView="dentro" viewport={{ once: true, amount: 0.35 }}>
      <defs>
        <radialGradient id="some">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="borda">
          <rect width="480" height={mapa.altura} fill="url(#some)" />
        </mask>
      </defs>
      <path d={mapa.vizinhas} fill="none" stroke="#F1EEE4" strokeOpacity="0.3" mask="url(#borda)" />
      <m.path d={mapa.curitiba} fill="#172A1F" variants={{ fora: { opacity: 0 }, dentro: { opacity: 1, transition: t(0.9, 0.5) } }} />
      <m.path d={mapa.curitiba} fill="none" stroke="#B4BFAF" strokeWidth="1.6" strokeLinejoin="round" pathLength={1} strokeDasharray="1" variants={{ fora: { strokeDashoffset: 1 }, dentro: { strokeDashoffset: 0, transition: calmo ? { duration: 0 } : { duration: 1.6, ease: [0.77, 0, 0.175, 1] } } }} />
      <circle cx={cx} cy={cy} r="4.5" fill="#F1EEE4" />
      <text x={cx - 12} y={cy + 5} textAnchor="end" fill="#F1EEE4" fontSize="16" fontWeight="600">
        Centro
      </text>
      <m.g style={{ transformOrigin: `${ux}px ${uy}px` }} variants={{ fora: { opacity: 0, scale: 0.9 }, dentro: { opacity: 1, scale: 1, transition: t(0.6, 1.1) } }}>
        <circle cx={ux} cy={uy} r="58" fill="#E8A23D" fillOpacity="0.14" />
        <path d={mapa.uberaba} fill="#E8A23D" />
      </m.g>
      <m.g variants={{ fora: { opacity: 0 }, dentro: { opacity: 1, transition: t(0.5, 1.4) } }}>
        <path d={`M${ux + 14} ${uy + 2}L${ux + 72} ${uy + 46}`} stroke="#F6B95A" strokeWidth="1.5" />
        <text x={ux + 62} y={uy + 70} fill="#F6B95A" stroke="#0E1611" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke" fontSize="27" className="font-titulo">
          Uberaba
        </text>
      </m.g>
    </m.svg>
  );
}

export function Area() {
  return (
    <section id="area" tabIndex={-1} className="grao bg-noite">
      <div className="caixa grid items-center gap-10 pb-20 md:grid-cols-2 lg:gap-16 lg:pb-28">
        <Surge>
          <h2 className="titulo-secao max-w-[15ch]">Na sua casa, em Curitiba e região.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-nevoa">A base é no Uberaba. Se você mora em outro bairro ou numa cidade vizinha, é só perguntar.</p>
          <ul className="mt-7 space-y-3">
            <li className="flex items-center gap-3">
              <Home size={20} className="shrink-0 text-brasa" aria-hidden="true" /> Atendimento individual, em domicílio
            </li>
            <li className="flex items-center gap-3">
              <Clock size={20} className="shrink-0 text-brasa" aria-hidden="true" /> Horário flexível, inclusive fins de semana
            </li>
          </ul>
          <a href={whatsapp('Oi, Tiago! Quero saber se você atende no meu bairro. Eu moro em: ')} target="_blank" rel="noopener" className="botao botao-linha mt-8">
            <WhatsApp /> Perguntar pelo meu bairro
          </a>
        </Surge>
        <div className="mx-auto w-full max-w-[32rem]">
          <Mapa />
        </div>
      </div>
    </section>
  );
}
