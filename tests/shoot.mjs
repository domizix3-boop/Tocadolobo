// Capturas para revisão: node tests/shoot.mjs [largura ou larguraxaltura ...] [--hero]
import { mkdir } from 'node:fs/promises';
import { start, stop, openPage, revealAll } from './helpers.mjs';

const args = process.argv.slice(2);
const soHero = args.includes('--hero');
const tamanhos = args.filter((a) => /^\d/.test(a)).map((a) => {
  const [w, h] = a.split('x').map(Number);
  return { w, h: h || (w < 600 ? 844 : w < 1100 ? 1024 : 900) };
});
await mkdir(new URL('./shots/', import.meta.url), { recursive: true });
await start();

async function capturar({ w, h }) {
  const { page, context, errors } = await openPage({ width: w, height: h });
  const nome = `${w}x${h}`;
  // espera o fim das animações de entrada do hero (nada de tempo fixo)
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
  await page.screenshot({ path: `tests/shots/${nome}-hero.png` });
  if (!soHero) {
    await revealAll(page);
    const alvos = ['sobre', 'especialidades', 'como-funciona', 'depoimentos', 'area', 'contato'];
    for (const id of [...alvos, 'rodape']) {
      const sel = id === 'rodape' ? 'footer' : `#${id}`;
      await page.locator(sel).screenshot({ path: `tests/shots/${nome}-${id}.png`, style: 'header, a[aria-label="Fale com o Tiago no WhatsApp"]{visibility:hidden!important}' });
    }
  }
  if (errors.length) console.log(nome, errors);
  await context.close();
}
// dois tamanhos de cada vez: rápido sem sufocar a máquina
const fila = tamanhos.length ? tamanhos : [{ w: 1440, h: 900 }, { w: 390, h: 844 }];
while (fila.length) await Promise.all(fila.splice(0, 2).map(capturar));
await stop();
console.log('ok');
