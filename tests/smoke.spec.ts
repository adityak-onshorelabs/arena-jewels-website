import { expect, test } from '@playwright/test';

const PAGES = [
  '/',
  '/collections',
  '/collections/blush-lace',
  '/collections/trillion-collar',
  '/bespoke',
  '/about',
  '/visit',
];
const BANNED_SLUGS = ['gilded-coil', 'silver-coil', 'rose-chain', 'coil-set'];

for (const path of PAGES) {
  test(`${path} loads cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const res = await page.goto(path, { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);
    const text = await page.locator('body').innerText();
    expect(text).not.toContain('₹');
    expect(text.toLowerCase()).not.toMatch(/lorem|coming soon/);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
    // No banned catalogue page anywhere in the markup
    expect(await page.content()).not.toMatch(/catalogue-(06|07|10|18)\./);
  });
}

for (const slug of [...BANNED_SLUGS, 'no-such-piece']) {
  test(`/collections/${slug} is a 404`, async ({ page }) => {
    const res = await page.goto(`/collections/${slug}`);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('not been drawn');
  });
}

test('every WhatsApp link uses wa.me with a prefilled message', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
  expect(hrefs.length).toBeGreaterThan(2);
  for (const h of hrefs) expect(h).toMatch(/^https:\/\/wa\.me\/91\d{10}\?text=.+/);
});

test('piece enquiry carries the name, code and page URL', async ({ page }) => {
  await page.goto('/collections/blush-lace');
  const href = await page
    .getByRole('link', { name: /enquire on whatsapp/i })
    .first()
    .getAttribute('href');
  const text = decodeURIComponent(href!.split('text=')[1]);
  expect(text).toContain('Blush Lace (AJ-NK-0003)');
  expect(text).toMatch(/\/collections\/blush-lace$/);
});

test('collection filter is kept in the URL and never empty', async ({ page }) => {
  await page.goto('/collections');
  await page.getByRole('button', { name: 'Sets' }).click();
  await expect(page).toHaveURL(/filter=sets/);
  await expect(page.locator('main ul a[href^="/collections/"]')).toHaveCount(2);
  await page.goto('/collections?filter=from-sketch');
  await expect(page.locator('main ul a[href^="/collections/"]')).toHaveCount(3);
});

test('visit form checks fields gently, then opens WhatsApp', async ({ page, context }) => {
  await page.goto('/visit');
  await page.getByRole('button', { name: /send on whatsapp/i }).click();
  await expect(page.getByText('Please enter your name')).toBeVisible();
  await page.getByLabel('Name').fill('Asha');
  await page.getByLabel('Mobile number').fill('098765 43210');
  await page.getByLabel('What would you like us to create?').fill('A pair of emerald drops');
  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('button', { name: /send on whatsapp/i }).click(),
  ]);
  const url = decodeURIComponent(popup.url().replaceAll('+', ' '));
  expect(url).toContain('Mobile: +91 98765 43210');
  expect(url).toContain('I would like you to create: A pair of emerald drops');
});

const WIDTHS = [360, 390, 430, 768, 1024, 1280, 1440, 1920];

test('no sideways scroll at any test width, portrait and landscape', async ({ page }) => {
  for (const path of ['/', '/collections', '/collections/blush-lace', '/bespoke', '/visit']) {
    for (const w of WIDTHS) {
      for (const [vw, vh] of [
        [w, Math.round(w * 1.9)],
        [Math.round(w * 1.9), w],
      ]) {
        if (vw > 3000) continue;
        await page.setViewportSize({ width: vw, height: vh });
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${path} at ${vw}x${vh}`).toBeLessThanOrEqual(0);
      }
    }
  }
});

test('intro plays, then the headline, header and buttons arrive', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-intro-playing]')).toHaveCount(1);
  await expect(page.locator('.site-header')).toHaveCSS('opacity', '0');
  await expect(page.locator('.floating-wa')).toHaveCSS('opacity', '0');
  await expect(page.locator('[data-intro-playing]')).toHaveCount(0, { timeout: 6000 });
  await expect(page.locator('.floating-wa')).toHaveCSS('opacity', '1', { timeout: 3000 });
  await expect(page.locator('.site-header')).toHaveCSS('opacity', '1');
  await expect(page.getByRole('link', { name: /begin your piece/i })).toBeVisible();
});

test('a tap skips the intro', async ({ page }) => {
  await page.goto('/');
  await page.mouse.click(10, 300);
  await expect(page.locator('[data-intro-playing]')).toHaveCount(0, { timeout: 1000 });
});

test.describe('reduce motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('no intro, no video, content visible at once', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-intro-playing]')).toHaveCount(0);
    await expect(page.locator('video')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.site-header')).toHaveCSS('opacity', '1');
  });
});
