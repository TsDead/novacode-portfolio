// Главная LLM-оценки, публичный отчёт и AI-страница для работодателей.
const { test, expect } = require('@playwright/test');
const { presetLang } = require('./helpers');

const CYRILLIC = /[А-Яа-яЁё]/;

async function openHome(page, url = '/index.html') {
  await page.goto(url);
}

test.describe('язык без окна выбора', () => {
  test('окна выбора нет, язык берётся из браузера', async ({ browser }) => {
    for (const [locale, lang] of [['ru-RU', 'ru'], ['en-US', 'en']]) {
      const ctx = await browser.newContext({ locale });
      const page = await ctx.newPage();
      await page.goto('/index.html');
      await expect(page.locator('#langGate')).toHaveCount(0);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('body')).not.toHaveClass(/menu-open/);
      await ctx.close();
    }
  });

  test('выбранный язык запоминается', async ({ page }) => {
    await page.goto('/index.html');
    await page.locator('.lang [data-lang="en"]').click();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('на AI-странице окна нет', async ({ page }) => {
    await page.goto('/ai.html');
    await expect(page.locator('#langGate')).toHaveCount(0);
  });
});

for (const path of ['index.html', 'ai.html']) {
  test(`${path}: в английской версии не осталось русского текста`, async ({ page }) => {
    await presetLang(page, 'ru');
    if (path === 'index.html') await openHome(page); else await page.goto('/' + path);
    await page.locator('.lang [data-lang="en"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(/^[^А-Яа-яЁё]*$/);
    const leftovers = await page.evaluate(re => {
      const rx = new RegExp(re);
      const out = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const n = walker.currentNode, el = n.parentElement;
        if (!el || el.closest('script, style, [hidden], .langgate, .visually-hidden')) continue;
        if (rx.test(n.textContent)) out.push(`<${el.tagName.toLowerCase()} class="${el.className}"> ${n.textContent.trim().slice(0, 50)}`);
      }
      document.querySelectorAll('[data-i18n-aria]').forEach(e => { if (rx.test(e.getAttribute('aria-label'))) out.push('aria-label: ' + e.getAttribute('aria-label')); });
      return out;
    }, CYRILLIC.source);
    expect(leftovers).toEqual([]);
  });
}

test.describe('главная', () => {
  test.beforeEach(async ({ page }) => { await presetLang(page); await openHome(page); });

  test('первый экран: оффер агентства, MAX и отзывы на Авито', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Покупаете AI-внедрение');
    await expect(page.locator('.hero__actions a.btn').first()).toHaveAttribute('href', /^https:\/\/max\.ru\/u\//);
    await expect(page.locator('.hero__actions a[href="#services"]')).toHaveCount(1);
    const portrait = page.locator('.hero__portrait img[src="img/stepan-bedin.webp"]');
    await expect(portrait).toBeVisible();
    expect(await portrait.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.revbadge')).toContainText('Авито');
    await page.locator('.revbadge').click();
    await expect(page.locator('#reviews')).toBeInViewport();
  });

  test('флагман: представитель заказчика, три этапа и первый шаг', async ({ page }) => {
    await expect(page.locator('#flagship h2')).toContainText('Независимый технический представитель');
    await expect(page.locator('#flagship .deliverables article')).toHaveCount(3);
    await expect(page.locator('#flagship')).toContainText('100–200');
    await expect(page.locator('#flagship .scope a.btn')).toHaveAttribute('href', /^https:\/\/max\.ru\/u\//);
    await expect(page.locator('#flagship a[href="https://t.me/n0vacode"]')).toHaveCount(1);
  });

  test('услуги: семь карточек с изображениями и CTA', async ({ page }) => {
    const cards = page.locator('#services .card');
    await expect(cards).toHaveCount(7);
    await expect(page.locator('#services .card__flag')).toHaveCount(1);
    for (const i of [0, 1, 2, 3, 4, 5, 6]) {
      const img = cards.nth(i).locator('.card__img');
      await expect(img).toHaveAttribute('src', /^img\/.+\.webp$/);
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
      await expect(cards.nth(i).locator('a.link')).toHaveAttribute('href', /^https:\/\/max\.ru\/u\//);
    }
    await expect(page.locator('#services')).toContainText('Серверы не продаю');
  });

  test('публичный пример: реальная ошибка, ограничения и ссылка на отчёт', async ({ page }) => {
    await expect(page.locator('#example')).toContainText('950,40 $');
    await expect(page.locator('#example')).toContainText('792 $');
    await expect(page.locator('#example')).toContainText('не независимый эксперт-человек');
    await page.locator('#example a[href="evaluation.html"]').click();
    await expect(page).toHaveURL(/evaluation\.html$/);
    await expect(page.locator('h1')).toContainText('Проверка AI-ассистента перед релизом');
  });

  test('кейсы: шесть работ, изображения и раскрытие подробностей', async ({ page }) => {
    const names = await page.locator('.pitem__name').allTextContents();
    expect(names).toEqual(['YFB Store', 'BarBot', 'Кумиры Северной Пальмиры', 'Ремонт квартир', 'Duallix']);
    await expect(page.locator('#work')).toContainText('Это не кейсы контроля внедрений');
    await expect(page.locator('.pfilter')).toHaveCount(0);
    await expect(page.locator('#work .tags')).toHaveCount(0);
    await page.locator('.pitem__btn', { hasText: 'Ремонт квартир' }).click();
    await expect(page.locator('.stage .stage__line')).toContainText('цену ремонта');
    const more = page.locator('.stage .more');
    await more.click();
    await expect(more).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.stage .details')).toHaveClass(/is-open/);
  });

  test('процесс: четыре шага от задачи до решения', async ({ page }) => {
    await expect(page.locator('#process .ladder li')).toHaveCount(4);
    await expect(page.locator('#process')).toContainText('останавливаете проект');
  });

  test('FAQ: шесть вопросов, без бесплатного пилота и аудита безопасности', async ({ page }) => {
    await expect(page.locator('#faq .fit-grid > div')).toHaveCount(6);
    await expect(page.locator('#faq')).toContainText('не получаю процент от подрядчиков');
    await expect(page.locator('#faq')).toContainText('не сертификация');
    await expect(page.locator('#faq')).toContainText('бесплатный пилот');
  });

  test('пункты меню ведут к своим разделам', async ({ page, isMobile }) => {
    for (const [href, id] of [['#services', 'services'], ['#example', 'example'], ['#work', 'work'], ['#process', 'process'], ['#contact', 'contact']]) {
      if (isMobile) await page.locator('#burger').click();
      await page.locator(`.nav a[href="${href}"]`).click();
      await expect(page.locator('#' + id)).toBeInViewport();
    }
    await expect(page.locator('.nav a[href="ai.html"]')).toHaveCount(0);
  });

  test('блок отзывов: четыре скриншота и ссылка на профиль Авито', async ({ page }) => {
    await expect(page.locator('#reviews .rev')).toHaveCount(4);
    await expect(page.locator('#reviews')).toContainText('Отзывы на Авито');
    await expect(page.locator('#reviews')).toContainText('другим услугам');
    await page.locator('#reviews').scrollIntoViewIfNeeded();
    const images = page.locator('#reviews .rev__shot');
    await expect(images).toHaveCount(4);
    for (const name of ['vladislav', 'marina', 'timur', 'maskhud']) {
      const image = images.nth(['vladislav', 'marina', 'timur', 'maskhud'].indexOf(name));
      await expect(image).toHaveAttribute('src', `img/reviews/${name}.webp`);
      await expect(image).toHaveAttribute('alt', /5 из 5/);
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    }
    await expect(page.locator('#reviews a[href="https://www.avito.ru/brands/bef6b6dd2afa4adc1995c39daeae428e"]')).toHaveCount(1);
  });

  test('цели Метрики: клики MAX и Telegram отправляют события', async ({ page }) => {
    await page.locator('.hero__actions a[href^="https://max.ru/u/"]').click();
    expect(await page.evaluate(() => window.ym.a.some(args => args[0] === 115089328 && args[1] === 'reachGoal' && args[2] === 'contact_max'))).toBe(true);
    await page.locator('#flagship a[href="https://t.me/n0vacode"]').click();
    expect(await page.evaluate(() => window.ym.a.some(args => args[0] === 115089328 && args[1] === 'reachGoal' && args[2] === 'contact_telegram'))).toBe(true);
  });

  test('ссылка «Для работодателей» в подвале ведёт на ai.html', async ({ page }) => {
    await expect(page.locator('.aiteaser')).toHaveCount(0);
    await page.locator('.foot a[href="ai.html"]').click();
    await expect(page).toHaveURL(/ai\.html$/);
    await expect(page.locator('h1')).toContainText('Степан');
  });

  test('почта копируется по нажатию и показывается подсказка', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'права на буфер обмена есть только в Chromium');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.locator('[data-copy="stepchikcrypto@gmail.com"]').click();
    await expect(page.locator('#toast')).toHaveClass(/is-on/);
    await expect(page.locator('#toast')).toContainText('stepchikcrypto@gmail.com');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('stepchikcrypto@gmail.com');
  });

  test('на телефоне закреплены MAX и ссылка на услуги', async ({ page, isMobile }) => {
    const bar = page.locator('#mcta');
    if (!isMobile) { await expect(bar).toBeHidden(); return; }
    await expect(bar).toBeVisible();
    await expect(bar.locator('a[href^="https://max.ru/u/"]')).toBeVisible();
    await expect(bar.locator('a[href="#services"]')).toBeVisible();
  });

  test('ссылки в подвале: политика конфиденциальности', async ({ page }) => {
    await page.locator('.foot a[href="privacy.html"]').click();
    await expect(page).toHaveURL(/privacy\.html$/);
  });

  test('с клавиатуры доступен переход к содержанию', async ({ page }) => {
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/index\.html#main$/);
  });

  test('уменьшенная анимация не скрывает текст и раскрываемые блоки', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(page.locator('.hero__line .caret')).toHaveCount(0);
    await expect(page.locator('.hero__line')).toContainText('Независимый технический представитель заказчика');
    const hidden = await page.locator('[data-reveal]').evaluateAll(els => els.filter(el => getComputedStyle(el).opacity !== '1').length);
    expect(hidden).toBe(0);
  });
});

test.describe('публичный отчёт', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/evaluation.html'); });

  test('фильтры показывают ошибки и исправления судьи', async ({ page }) => {
    await expect(page.locator('.question')).toHaveCount(16);
    await page.locator('[data-filter="errors"]').click();
    await expect(page.locator('.question:visible')).toHaveCount(5);
    await expect(page.locator('[data-filter="errors"]')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('[data-filter="corrections"]').click();
    await expect(page.locator('.question:visible')).toHaveCount(4);
  });

  test('источники раскрываются внутри вопроса, есть сырой JSON и возврат на главную', async ({ page }) => {
    await page.locator('#q01 > summary').click();
    await page.locator('#q01 .sources summary').first().click();
    await expect(page.locator('#q01 .sources').first()).toHaveAttribute('open', '');
    await expect(page.locator('a[href="evaluation-results.json"]')).toHaveCount(1);
    await page.locator('.brand[href="index.html"]').click();
    await expect(page).toHaveURL(/index\.html$/);
  });
});

test.describe('меню на телефоне', () => {
  test.skip(({ isMobile }) => !isMobile, 'бургер есть только на телефоне');
  test('открывается, закрывается по Esc и после выбора пункта', async ({ page }) => {
    await presetLang(page);
    await openHome(page);
    const burger = page.locator('#burger'), nav = page.locator('#nav');
    await burger.click();
    await expect(burger).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toHaveClass(/is-open/);
    await page.keyboard.press('Escape');
    await expect(nav).not.toHaveClass(/is-open/);
    await burger.click();
    await nav.locator('a[href="#work"]').click();
    await expect(nav).not.toHaveClass(/is-open/);
    await expect(page.locator('#work')).toBeInViewport();
  });
});

test.describe('AI-страница', () => {
  test.beforeEach(async ({ page }) => { await presetLang(page); await page.goto('/ai.html'); });

  test('семь AI-проектов, у каждого есть ссылка на код или демо', async ({ page }) => {
    const names = await page.locator('.pitem__name').allTextContents();
    expect(names).toHaveLength(7);
    expect(names).toContain('AI Agent');
    expect(names).not.toContain('YFB Store');
    for (const btn of await page.locator('.pitem__btn').all()) {
      await btn.click();
      await expect(page.locator('.stage a.link')).toHaveAttribute('href', /^https:\/\/(github\.com\/TsDead|tsdead\.github\.io)\//);
    }
  });

  test('карточка стека и ссылка обратно на главную', async ({ page, isMobile }) => {
    await expect(page.locator('.stackcard li')).toHaveCount(11);
    if (isMobile) await page.locator('#burger').click();
    await page.locator('.nav a[href="index.html"]').click();
    await expect(page).toHaveURL(/index\.html$/);
  });
});
