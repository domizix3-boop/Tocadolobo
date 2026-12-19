// Gera public/og.jpg (imagem que aparece ao compartilhar o link) e public/apple-touch-icon.png.
// Uso: node scripts/og.mjs (usa o Chromium do Playwright)
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const dados = async (caminho, tipo) => `data:${tipo};base64,${(await readFile(raiz + caminho)).toString('base64')}`;
const marca = (await readFile(`${raiz}public/favicon.svg`, 'utf8')).replace(/<\?xml[^>]*>/, '');
const lobo = await dados('assets/fotos-originais/lobo-pinheiros.webp', 'image/webp');
const titulo = await dados('node_modules/@fontsource/young-serif/files/young-serif-latin-400-normal.woff2', 'font/woff2');
const corpo = await dados('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2', 'font/woff2');

const navegador = await chromium.launch({ args: ['--no-sandbox'] });
const abrir = async (width, height, html) => {
  const pagina = await navegador.newPage({ viewport: { width, height } });
  await pagina.setContent(html, { waitUntil: 'load' });
  await pagina.evaluate(() => document.fonts.ready);
  return pagina;
};

const og = await abrir(
  1200,
  630,
  `<style>
    @font-face { font-family: T; src: url(${titulo}) format('woff2'); }
    @font-face { font-family: C; src: url(${corpo}) format('woff2'); font-weight: 300 900; }
    body { margin: 0; width: 1200px; height: 630px; position: relative; overflow: hidden; background: #0E1611; color: #F1EEE4; font-family: C; }
    img { position: absolute; left: 196px; top: -40px; height: 780px; }
    .veu { position: absolute; inset: 0; background: linear-gradient(90deg, #0E1611 17%, rgb(14 22 17 / .84) 38%, rgb(14 22 17 / 0) 66%); }
    .texto { position: absolute; left: 72px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; }
    .marca { display: flex; align-items: center; gap: 18px; font: 400 38px T; }
    .marca svg { height: 72px; width: auto; }
    h1 { font: 400 76px/1.04 T; letter-spacing: -.02em; margin: 40px 0 28px; }
    p { margin: 0; font-size: 29px; line-height: 1.4; font-weight: 500; }
    b { color: #F6B95A; font-weight: 600; }
  </style>
  <img src="${lobo}"><div class="veu"></div>
  <div class="texto"><div class="marca">${marca} Toca do Lobo</div><h1>Um cão<br>equilibrado<br>começa em casa.</h1><p>Adestramento em domicílio em Curitiba<br><b>Nota 5,0 no Google</b></p></div>`,
);
await og.screenshot({ path: `${raiz}public/og.jpg`, type: 'jpeg', quality: 84 });

const icone = await abrir(180, 180, `<style>body{margin:0;height:180px;display:grid;place-items:center;background:#172A1F}svg{height:128px;width:auto}</style>${marca}`);
await icone.screenshot({ path: `${raiz}public/apple-touch-icon.png` });

await navegador.close();
console.log('ok  og.jpg e apple-touch-icon.png');
