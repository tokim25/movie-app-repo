import { test, expect } from '@playwright/test';
import { omitMappedPosters, switchToFlatView, rows } from './helpers.js';

const pixelPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

test('visible poster images are requested eagerly', async ({ page }) => {
  let posterRequests = 0;
  await page.route('https://upload.wikimedia.org/**', async (route) => {
    posterRequests += 1;
    await route.fulfill({
      status: 200,
      contentType: 'image/png',
      body: pixelPng,
    });
  });

  await page.goto('/');
  await switchToFlatView(page);

  await expect(rows(page).first().locator('.poster img')).toHaveAttribute('loading', 'eager');
  await expect.poll(() => posterRequests).toBeGreaterThan(0);
});

test('movies without mapped artwork show a decorative title card beside the title and year', async ({ page }) => {
  await omitMappedPosters(page, [182]); // Jett Jackson
  await page.goto('/');
  await switchToFlatView(page);
  await page.locator('#search').fill('Jett Jackson: The Movie');

  const row = rows(page).filter({ hasText: 'Jett Jackson: The Movie' });
  await expect(row.locator('.title')).toHaveText('Jett Jackson: The Movie (2001)');
  await expect(row.locator('.posterFallback')).toBeVisible();
  await expect(row.locator('.posterFallback')).toBeEmpty();
  await expect(row.locator('.posterFallback')).toHaveAttribute('aria-hidden', 'true');
  await expect(row.locator('.posterFallback')).toHaveAttribute('data-title', 'Jett Jackson');
});

test('a failed remote poster request keeps the poster slot and shows the fallback', async ({ page }) => {
  // Toy Story has a TMDB backup, so both poster hosts have to fail.
  await page.route('https://upload.wikimedia.org/**', route => route.abort('failed'));
  await page.route('https://image.tmdb.org/**', route => route.abort('failed'));
  await page.goto('/');
  await switchToFlatView(page);

  await page.locator('#search').fill('Toy Story');
  const row = rows(page).filter({ hasText: 'Toy Story (1995)' });
  await expect(row.locator('.title')).toHaveText('Toy Story (1995)');
  await expect(row.locator('.posterFallback')).toBeVisible();
  await expect(row.locator('.posterFallback')).not.toHaveAttribute('data-title');
  await expect(row.locator('.posterZoom')).toHaveCount(0);
});

test('a failed Wikimedia and TMDB pair leaves the decorative placeholder', async ({ page }) => {
  await page.route('https://upload.wikimedia.org/**', route => route.abort('failed'));
  await page.route('https://image.tmdb.org/**', route => route.abort('failed'));
  await page.goto('/');
  await switchToFlatView(page);

  const fallbackRequest = page.waitForRequest('https://image.tmdb.org/t/p/w500/2xUjYwL6Ol7TLJPPKs7sYW5PWLX.jpg');
  await page.locator('#search').fill('The Prince of Egypt');
  await fallbackRequest;
  const row = rows(page).filter({ hasText: 'The Prince of Egypt (1998)' });
  await expect(row.locator('.posterFallback')).toBeVisible();
  await expect(row.locator('.posterZoom')).toHaveCount(0);
});

test('verified runtime appears in shelf metadata across the catalog', async ({ page }) => {
  await page.goto('/');
  await switchToFlatView(page);

  await page.locator('#search').fill('Peter Pan (Broadway Musical)');
  await expect(rows(page).filter({ hasText: 'Peter Pan (Broadway Musical)' }).locator('.runtime')).toHaveText('1h 44m');

  await page.locator('#search').fill('Toy Story');
  await expect(rows(page).filter({ hasText: 'Toy Story (1995)' }).locator('.runtime')).toHaveText('1h 21m');
});

test('long studio metadata keeps runtime with the movie facts, and the actions beside them', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await switchToFlatView(page);
  await page.locator('#search').fill('Bringing Up Baby');

  const row = rows(page).filter({ hasText: 'Bringing Up Baby (1938)' });
  const positions = await row.evaluate(element => {
    const facts = element.querySelector('.rowMeta').getBoundingClientRect();
    const runtime = element.querySelector('.runtime').getBoundingClientRect();
    const main = element.querySelector('.rowMain').getBoundingClientRect();
    const actions = element.querySelector('.rowActs').getBoundingClientRect();
    return {
      runtimeInsideFacts: runtime.top >= facts.top && runtime.bottom <= facts.bottom + 1,
      actionsBesideFacts: actions.left >= main.right - 1
    };
  });

  expect(positions).toEqual({ runtimeInsideFacts: true, actionsBesideFacts: true });
});
