// Sobe o build (vite preview) e abre páginas no Chromium já instalado.
import { preview } from 'vite';
import { chromium } from 'playwright-core';

let servidor;
let browser;
// DEV_URL=http://localhost:5173 usa o servidor de desenvolvimento em vez do build
const base = process.env.DEV_URL || 'http://localhost:4319';
export const url = (c = '/') => `${base}${c}`;

export async function start() {
  if (!process.env.DEV_URL) servidor = await preview({ preview: { port: 4319, strictPort: true }, logLevel: 'error' });
  browser = await chromium.launch({ args: ['--no-sandbox'] });
}

export async function stop() {
  await browser?.close();
  servidor?.httpServer.closeAllConnections?.();
  servidor?.httpServer.close();
}

export async function openPage({ width = 1440, height = 900, ...opcoes } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600, ...opcoes });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => !/ERR_ABORTED/.test(r.failure()?.errorText ?? '') && errors.push(`${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.goto(url(), { waitUntil: 'load' });
  await page.waitForFunction(() => 'pronto' in document.documentElement.dataset);
  return { page, context, errors };
}

/** Percorre a página (liga as seções, dispara revelações e imagens lazy) e espera tudo assentar. */
export async function revealAll(page) {
  const escondidos = () => page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length);
  const passo = await page.evaluate(() => Math.round(innerHeight * 0.6));
  for (let vez = 0; vez < 4; vez++) {
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= total; y += passo) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
      await page.waitForTimeout(90);
    }
    await page.waitForFunction(() => [...document.querySelectorAll('[data-reveal]')].every((e) => ['0', '1'].includes(getComputedStyle(e).opacity)), null, { timeout: 15000 });
    if (!(await escondidos())) break;
  }
  if (await escondidos()) throw new Error(`${await escondidos()} blocos continuam escondidos depois de percorrer a página`);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
}
