const { test, expect } = require('@playwright/test');

test('отчёт начинается с понятного вывода и содержит все вопросы', async ({ page }) => {
  await page.goto('/evaluation.html');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Проверка AI-ассистента перед релизом');
  await expect(page.locator('#main-result')).toContainText('таблица ошибок и приоритеты исправлений');
  await expect(page.locator('.question')).toHaveCount(16);
  await expect(page.locator('.example')).toHaveCount(3);
  await expect(page.locator('.review-list li')).toHaveCount(5);
});

test('CTA отчёта отправляет цель contact_telegram', async ({ page }) => {
  await page.goto('/evaluation.html');
  await page.locator('.cta a[href="https://t.me/n0vacode"]').click();
  expect(await page.evaluate(() => window.ym.a.some(args => args[0] === 115089328 && args[1] === 'reachGoal' && args[2] === 'contact_telegram'))).toBe(true);
});

test('фильтры и переход из примера раскрывают нужные доказательства', async ({ page }) => {
  await page.goto('/evaluation.html');
  await page.getByRole('button', { name: /С ошибками/ }).click();
  await expect(page.locator('.question:visible')).toHaveCount(5);
  await expect(page.locator('#result-count')).toHaveText('Показано: 5');
  await page.locator('[data-open-question="q08"]').click();
  await expect(page.locator('#q08')).toHaveAttribute('open', '');
  await expect(page.locator('#q08 .model-answer').nth(1)).toContainText('792');
  await expect(page.locator('.question:visible')).toHaveCount(16);
});
