# Toca do Lobo Adestramento

Site de uma página para o adestrador Tiago (Curitiba, PR). React + Vite + TypeScript, Tailwind, Framer Motion, Lenis e Lucide. O HTML sai pronto do build, então o conteúdo aparece antes do JavaScript.

## Comandos

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # gera dist/ (é a pasta a publicar)
npm run preview    # abre o build
npm test           # testes no Chromium, precisa do build feito
npm run shoot      # capturas em tests/shots: node tests/shoot.mjs 1440 390x664
npm run imagens    # refaz as imagens, precisa de ffmpeg
node scripts/og.mjs # refaz a imagem de compartilhamento e o ícone do iPhone
```

## Onde mexer

| Para mudar | Arquivo |
|---|---|
| Textos, telefone, mensagens do WhatsApp, depoimentos, créditos | `src/lib/conteudo.ts` |
| Cores, fontes e largura da página | `tailwind.config.ts` |
| Botões, cartões, grão e animação de entrada | `src/index.css` |
| Título do Google, descrição e dados do negócio | `index.html` |
| Fotos | `assets/fotos-originais/` e `scripts/imagens.sh` (lista em `assets/creditos-fotos.md`) |
| Seções, uma por arquivo | `src/components/` |

`src/lib/mapa.ts` tem o contorno real de Curitiba (IBGE) e do Uberaba (OpenStreetMap). Não precisa editar.

## Desempenho (medido em 2026-12-17)

Lighthouse 12 nesta máquina, um celular com Linux, sem placa de vídeo e com resultados que oscilam: por isso, mediana de 3 medições.

| Cenário | Nota |
|---|---|
| Celular, simulação padrão (4× mais lento) | 87 (de 82 a 92) |
| Celular, calibrado para esta máquina (1×) | 97 |
| Computador | 87 (de 83 a 90) |
| Acessibilidade, boas práticas e SEO | 100 |

Confirme no PageSpeed Insights depois de publicar. O que mais pesou: o HTML sai pronto do build, o React liga primeiro só o topo e cada seção quando ela se aproxima da tela (`src/lib/hidratacao.tsx`), e o scroll suave só é baixado quando o mouse se mexe. Embutir o CSS no HTML piorou a nota (de 89 para 59) e ficou de fora.

## Falta receber do cliente

- [ ] Foto do Tiago com um cão (a mais importante; hoje não há nenhuma foto dele)
- [ ] Logo oficial, se existir. A atual é uma proposta: `Marca` em `src/components/Icones.tsx` e `public/favicon.svg`
- [ ] Nome ou iniciais de quem escreveu cada depoimento
- [ ] Link do perfil no Google, para o selo de avaliações abrir a página
- [ ] Cidades vizinhas que ele atende de fato
- [ ] Domínio. Com ele, em `index.html`: deixar `og:image` com endereço completo e acrescentar `<link rel="canonical">`

A nota "5,0" e as "40 avaliações" estão escritas à mão em `Hero.tsx`, `Sobre.tsx` e `Depoimentos.tsx`: atualize quando mudarem.
