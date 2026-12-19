// Testes do site (build de produção): npm run build && npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { start, stop, openPage, url, revealAll } from './helpers.mjs';

const WA = 'https://wa.me/5541995861967?text=';
const SECOES = ['inicio', 'sobre', 'especialidades', 'como-funciona', 'depoimentos', 'area', 'contato'];

before(start);
after(stop);

test('HTML pré-renderizado traz conteúdo, SEO e dados do negócio', async () => {
  const html = await (await fetch(url('/'))).text();
  assert.match(html, /<html lang="pt-BR"/);
  assert.match(html, /<h1[^>]*>\s*Um cão equilibrado começa em casa\./);
  assert.match(html, /<meta name="description" content="[^"]*Curitiba/);
  assert.match(html, /rel="preload" href="\/assets\/young-serif-latin-400-normal-[^"]+\.woff2" as="font"/);
  for (const id of SECOES) assert.ok(html.includes(`id="${id}"`), `seção ${id} no HTML`);
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld.telephone, '+55 41 99586-1967');
  assert.equal(ld.address.addressLocality, 'Curitiba');
});

test('o briefing está na página: nota, depoimentos, especialidades, passos e área', async () => {
  const { page, context } = await openPage();
  const texto = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  for (const t of [
    'reforço positivo', 'no Google — 40 avaliações', 'Ansiedade de separação', 'Agitação, latidos e destruição', 'Obediência básica',
    'Cão adotado ou resgatado', 'Huskies Siberianos', 'Samoyedas', 'Uberaba', 'fins de semana', '+55 41 99586-1967', 'vagas por semana são limitadas',
    'técnicas didáticas e tranquilas', 'Mesmo sendo domingo', 'atencioso, pontual e comprometido', 'a família toda evoluiu junto', '© 2026 Toca do Lobo Adestramento',
  ]) assert.ok(texto.includes(t), `falta: ${t}`);
  assert.equal(await page.locator('#como-funciona ol > li').count(), 4);
  assert.equal(await page.locator('#depoimentos blockquote').count(), 4);
  await context.close();
});

for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]]) {
  test(`${w}x${h}: sem erros, sem rolagem lateral, imagens carregam, WhatsApp certo`, async () => {
    const { page, errors, context } = await openPage({ width: w, height: h });
    await revealAll(page);
    const r = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      sobra: document.documentElement.scrollWidth - innerWidth,
      wa: [...document.querySelectorAll('a[href*="wa.me"]')].map((a) => ({ href: a.href, alvo: a.target, rel: a.rel })),
      semAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      quebradas: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.currentSrc),
    }));
    assert.equal(r.h1, 1);
    assert.ok(r.sobra <= 0, `rolagem lateral de ${r.sobra}px`);
    assert.ok(r.wa.length >= 10);
    for (const a of r.wa) {
      assert.ok(a.href.startsWith(WA), a.href);
      assert.equal(a.alvo, '_blank');
      assert.match(a.rel, /noopener/);
    }
    assert.equal(r.semAlt, 0);
    assert.deepEqual(r.quebradas, []);
    assert.deepEqual(errors, []);
    await context.close();
  });
}

test('o botão principal cabe na primeira tela', async () => {
  for (const [w, h] of [[320, 568], [360, 640], [375, 553], [390, 664], [390, 844], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900]]) {
    const { page, context } = await openPage({ width: w, height: h });
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
    const b = await page.locator('#inicio a.botao-brasa').boundingBox();
    assert.ok(b.y + b.height <= h, `${w}x${h}: o botão termina em ${Math.round(b.y + b.height)}`);
    await context.close();
  }
});

test('escolher o problema no hero muda a mensagem que vai para o WhatsApp', async () => {
  const { page, context } = await openPage();
  const cta = page.locator('#inicio a.botao-brasa');
  const padrao = await cta.getAttribute('href');
  const chip = page.getByRole('button', { name: 'Sofre quando fica só' });
  await chip.click();
  assert.equal(await chip.getAttribute('aria-pressed'), 'true');
  assert.match(decodeURIComponent(await cta.getAttribute('href')), /ansiedade de separação/);
  await page.locator('#inicio [aria-live]').getByText('ansiedade de separação').waitFor();
  await chip.click();
  assert.equal(await cta.getAttribute('href'), padrao);
  await context.close();
});

for (const [w, h] of [[1440, 900], [1024, 768], [390, 664]]) {
  test(`${w}x${h}: cada link do menu passa pela cortina e para com o título visível abaixo do cabeçalho`, async () => {
    const { page, errors, context } = await openPage({ width: w, height: h });
    for (const [nome, id] of [['Especialidades', 'especialidades'], ['Como funciona', 'como-funciona'], ['Sobre o Tiago', 'sobre'], ['Contato', 'contato'], ['Depoimentos', 'depoimentos']]) {
      if (w < 1024) await page.getByRole('button', { name: 'Abrir menu' }).tap();
      await page.locator(w < 1024 ? '#menu-movel' : 'header').getByRole('link', { name: nome, exact: true }).click();
      await page.locator('[data-cortina]').waitFor({ state: 'attached' });
      await page.locator('[data-cortina]').waitFor({ state: 'detached', timeout: 8000 });
      const r = await page.evaluate((id) => ({ titulo: document.querySelector(`#${id} h2`).getBoundingClientRect().top, menu: document.querySelector('header nav').getBoundingClientRect().bottom, alto: innerHeight, hash: location.hash }), id);
      assert.ok(r.titulo > r.menu + 8 && r.titulo < r.alto * 0.6, `${id}: título em ${Math.round(r.titulo)}, menu termina em ${Math.round(r.menu)}`);
      assert.equal(r.hash, `#${id}`);
    }
    assert.deepEqual(errors, []);
    await context.close();
  });
}

test('teclado: "ir para o conteúdo" vem primeiro e os links do menu não passam pela cortina', async () => {
  const { page, context } = await openPage();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Ir para o conteúdo');
  await page.locator('header').getByRole('link', { name: 'Como funciona' }).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('[data-cortina]').count(), 0);
  await page.waitForFunction(() => document.activeElement.id === 'como-funciona');
  await context.close();
});

test('menu do celular abre, trava a rolagem, fecha com Esc e navega', async () => {
  const { page, context } = await openPage({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Abrir menu' }).tap();
  await page.locator('#menu-movel').waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.style.overflow), 'hidden');
  await page.keyboard.press('Escape');
  await page.locator('#menu-movel').waitFor({ state: 'detached' });
  assert.equal(await page.evaluate(() => document.documentElement.style.overflow), '');
  await page.getByRole('button', { name: 'Abrir menu' }).tap();
  await page.locator('#menu-movel').getByRole('link', { name: 'Sobre o Tiago' }).tap();
  await page.waitForFunction(() => Math.abs(document.querySelector('#sobre').getBoundingClientRect().top) < 4, null, { timeout: 8000 });
  await page.locator('[data-cortina]').waitFor({ state: 'detached', timeout: 8000 });
  await context.close();
});

test('hero no computador: lobo e fundo são camadas que se movem em ritmos diferentes', async () => {
  const { page, context } = await openPage();
  const pos = () => page.evaluate(() => ['.assenta', '.emerge'].map((s) => new DOMMatrix(getComputedStyle(document.querySelector(`#inicio ${s}`).closest('div')).transform)).map((d) => [d.e, d.f]));
  await page.mouse.move(1400, 400);
  await page.waitForFunction(() => Math.abs(new DOMMatrix(getComputedStyle(document.querySelector('#inicio .emerge').closest('div')).transform).e) > 12);
  const [f, l] = await pos();
  assert.ok(Math.abs(l[0]) > Math.abs(f[0]) * 2, `mouse: lobo ${l[0]}, fundo ${f[0]}`);
  await page.evaluate(() => scrollTo({ top: 500, behavior: 'instant' }));
  await page.waitForFunction(() => new DOMMatrix(getComputedStyle(document.querySelector('#inicio .assenta').closest('div')).transform).f > 30);
  const [f2, l2] = await pos();
  assert.ok(f2[1] > l2[1] * 2, `rolagem: fundo ${f2[1]}, lobo ${l2[1]}`);
  await context.close();
});

test('no celular só a foto leve do hero é baixada', async () => {
  const { page, context } = await openPage({ width: 390, height: 844, deviceScaleFactor: 2 });
  const pedidos = await page.evaluate(() => performance.getEntriesByType('resource').map((r) => r.name).filter((n) => n.includes('/img/lobo')));
  assert.equal(pedidos.length, 1, pedidos.join());
  assert.match(pedidos[0], /lobo-retrato-\d+\.avif/);
  await context.close();
});

test('movimento reduzido: tudo visível e parado, sem cortina', async () => {
  const { page, context } = await openPage({ reducedMotion: 'reduce' });
  await revealAll(page);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('header').getByRole('link', { name: 'Depoimentos' }).click();
  assert.equal(await page.locator('[data-cortina]').count(), 0);
  await page.waitForFunction(() => Math.abs(document.querySelector('#depoimentos').getBoundingClientRect().top) < 4);
  await context.close();
});

test('sem JavaScript o conteúdo continua legível', async () => {
  const { chromium } = await import('playwright-core');
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await (await b.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto(url());
  const opacidades = await page.locator('[data-reveal]').evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
  assert.ok(opacidades.length > 10 && opacidades.every((o) => o === '1'));
  await b.close();
});

test('toda foto do Wikimedia Commons usada tem crédito no rodapé', async () => {
  const lista = await readFile(new URL('../assets/creditos-fotos.md', import.meta.url), 'utf8');
  const commons = [...lista.matchAll(/https:\/\/commons\.wikimedia\.org\/wiki\/File:[^\s|)]+/g)].map((m) => m[0]);
  const html = await (await fetch(url('/'))).text();
  const exigem = lista.split('\n').filter((l) => l.includes('commons.wikimedia.org') && /CC BY/.test(l));
  assert.ok(commons.length >= 7);
  for (const l of exigem) {
    const u = l.match(/https:\/\/commons\.wikimedia\.org\/wiki\/File:[^\s|)]+/)[0];
    assert.ok(html.includes(u), `sem crédito: ${u}`);
  }
});

test('alvos de toque têm pelo menos 44px no celular', async () => {
  const { page, context } = await openPage({ width: 390, height: 844 });
  await revealAll(page);
  const pequenos = await page.evaluate(() =>
    [...document.querySelectorAll('a, button')]
      .filter((e) => !e.closest('footer p') && !e.classList.contains('sr-only') && e.checkVisibility({ visibilityProperty: true }))
      .map((e) => [e.textContent.trim() || e.ariaLabel, Math.round(e.getBoundingClientRect().height)])
      .filter(([, h]) => h < 44),
  );
  assert.deepEqual(pequenos, []);
  await context.close();
});
