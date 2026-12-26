import { test, expect } from '@playwright/test';
import { omitMappedPosters, setupSampleFamily } from './helpers.js';
import { expectNoA11yViolations } from './a11y.js';

// Curated lists (data-lists.js) live on their own Lists tab as passport
// cards: the in-season list first with a "Now showing" badge, the rest on
// themed shelves, out-of-season lists as calendar cards under "Coming
// attractions" and tucked-away lists in a box at the bottom. Every in-season list (up to 3) also gets a card on Tonight.
// A list with fewer than 5 titles that fit the selected kids is not shown
// (A small number of intentionally narrow representation lists set a lower
// threshold explicitly while the catalog grows).

async function startOn(page, isoDate) {
  await page.clock.setFixedTime(new Date(isoDate));
  await page.goto('/');
  await setupSampleFamily(page);
}

// Waits for the passport flight (and any other running animation) to finish.
async function settleAnimations(page) {
  await expect(page.locator('.ppFlight')).toHaveCount(0);
  await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
}

async function openLists(page) {
  await page.locator('#tabLists').click();
  await page.locator('#listsScreen').waitFor({ state: 'visible' });
}

// Watching as adults only, every film on a list counts.
async function watchAsAdultsOnly(page) {
  await page.locator('#tabHome').click();
  await page.locator('#tonightWhoPill').click();
  for (const name of ['Simon', 'Nora']) {
    await page.locator('#tonightKidChoices .choiceChip', { hasText: name }).click();
  }
  await expect(page.locator('#tonightWhoPill')).toContainText('Adults only');
  await page.keyboard.press('Escape');
}

// Opening a list from the Lists tab flies a copy of the card to the opened
// list's cover and swings its front open, after Airbnb's Host Passport.
test('opening a list animates the case alone and reveals the list', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await page.locator('#listsBody .passport.hero').click();
  await expect(page.locator('.ppFlight')).toHaveCount(1);
  await expect(page.locator('.ppFlight')).toHaveAttribute('aria-hidden', 'true');
  const currentCover = page.locator('.ppFlight .ppLeaf > .ppCaseCover[data-list="christmas"]');
  await expect(currentCover).toHaveCount(1);
  await expect(currentCover.locator('.ppCaption')).toHaveCount(0);
  await expect(page.locator('#openListName')).toBeFocused();
  await settleAnimations(page);
  await expect(page.locator('#openListName')).toHaveText('Christmas movies');
  await expect(page.locator('#listOpen .ppSpread')).toHaveCSS('opacity', '1');
  await expect(page.locator('#listOpen .coverCopy')).toBeVisible();
  await expect(page.locator('#openListRows li.row').first()).toBeVisible();
});

// Safari drew the front cover's posters and badge mirrored on the insert,
// because backface-visibility doesn't always hide a face's own layers. The
// faces now swap by opacity once the cover is edge-on.
test('the case cover hides its front once it swings past edge-on', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await page.locator('#listsBody .passport.hero').click();
  const front = page.locator('.ppFlight .ppLeaf > .ppCaseCover');
  const back = page.locator('.ppFlight .ppLeafBack');
  const seek = ms => page.evaluate(t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t; }), ms);
  // The case lands on the tray by 405ms and swings until 880ms.
  await seek(460);
  await expect(front).toHaveCSS('opacity', '1');
  await expect(back).toHaveCSS('opacity', '0');
  await seek(820);
  await expect(front).toHaveCSS('opacity', '0');
  await expect(back).toHaveCSS('opacity', '1');
});

// The disc's numbers drew through the closed cover on its way home, because
// the cover and the tray copy under it shared a plane. The tray now goes once
// the cover has shut, and the cover sits just above it.
test('Back hides the disc tray once the case has shut', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await page.locator('#listsBody .passport.hero').click();
  await settleAnimations(page);
  await page.locator('#listsBackBtn').click();
  const under = page.locator('.ppFlight .ppUnder');
  const seek = ms => page.evaluate(t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t; }), ms);
  // The case shuts by about 314ms, then flies home.
  await seek(200);
  await expect(under).toHaveCSS('opacity', '1');
  await seek(540);
  await expect(under).toHaveCSS('opacity', '0');
  expect(await page.locator('.ppFlight .ppLeaf').evaluate(el => getComputedStyle(el).transform)).toContain('matrix3d');
});

test('the disc counts sit evenly around the hub at phone widths', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  const card = page.locator('#listsBody .passport[data-list="overlooked-favorites"]');
  await card.click();
  const disc = page.locator('#listOpen .ppDisc');
  const positions = () => disc.evaluate(el => {
    const geometry = node => {
      const box = node.getBoundingClientRect();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    };
    return { hub: geometry(el), counts: [...el.querySelectorAll('.ppNum')].map(geometry) };
  });

  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const { hub, counts: [fit, films, years] } = await positions();
    expect(fit.x).toBeLessThan(hub.x);
    expect(films.x).toBeGreaterThan(hub.x);
    expect(Math.abs((fit.x + films.x) / 2 - hub.x)).toBeLessThan(1);
    expect(Math.abs(fit.y - films.y)).toBeLessThan(1);
    expect(fit.y).toBeLessThan(hub.y);
    expect(Math.abs(years.x - hub.x)).toBeLessThan(1);
    expect(years.y).toBeGreaterThan(hub.y);
  }

  await page.locator('#listsBackBtn').click();
  await watchAsAdultsOnly(page);
  await openLists(page);
  await card.click();
  const { hub, counts } = await positions();
  expect(counts).toHaveLength(2);
  expect(Math.abs(counts[0].x - hub.x)).toBeLessThan(1);
  expect(Math.abs(counts[1].x - hub.x)).toBeLessThan(1);
});

test('Back flies the cover home to its card and focuses it', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await page.locator('#listsBody .passport.hero').click();
  await settleAnimations(page);
  await page.locator('#listsBackBtn').click();
  await expect(page.locator('.ppFlight')).toHaveCount(1);
  await expect(page.locator('#listsBody .passport.hero')).toBeFocused();
  await settleAnimations(page);
  await expect(page.locator('#listsIndex')).toBeVisible();
  await expect(page.locator('#listsBody .passport.hero')).toHaveCSS('opacity', '1');
});

test('Back returns to where the Lists tab was scrolled and lands the flight on screen', async ({ page }) => {
  // Behave like Safari, where focusing a button often does not scroll it into view.
  await page.addInitScript(() => {
    const focus = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function () { focus.call(this, { preventScroll: true }); };
  });
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  const card = page.locator('#listsBody .passport').nth(6);
  await card.scrollIntoViewIfNeeded();
  const listName = await card.locator('.ppName').textContent();
  const scrolled = await page.evaluate(() => window.scrollY);
  expect(scrolled).toBeGreaterThan(0);
  await card.click();
  await settleAnimations(page);
  await page.locator('#listsBackBtn').click();
  // Where the flight lands must be on screen while it runs, not below the fold.
  const book = await page.locator('.ppBook').boundingBox();
  const target = page.locator('#listsBody .passport', { hasText: listName });
  const box = await target.boundingBox();
  const vh = page.viewportSize().height;
  expect(box.y).toBeGreaterThanOrEqual(0);
  // Within a pixel: scrollIntoView can leave a card a fraction of a pixel past the edge.
  expect(box.y + box.height).toBeLessThanOrEqual(vh + 1);
  expect(book).not.toBeNull();
  expect(await page.evaluate(() => window.scrollY)).toBe(scrolled);
  await settleAnimations(page);
  await expect(target).toBeFocused();
});

test('Back while a list is still opening reverses the flight', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await page.locator('#listsBody .passport.hero').click();
  await page.locator('#listsBackBtn').click();
  await settleAnimations(page);
  await expect(page.locator('#listsIndex')).toBeVisible();
  await expect(page.locator('#listOpen')).toBeHidden();
  await expect(page.locator('#listsBody .passport.hero')).toBeFocused();
});

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('opening a list skips the flight', async ({ page }) => {
    await startOn(page, '2026-12-18T19:00:00');
    await openLists(page);
    await page.locator('#listsBody .passport.hero').click();
    await expect(page.locator('#openListName')).toHaveText('Christmas movies');
    await expect(page.locator('.ppFlight')).toHaveCount(0);
  });
});

test('Lists is its own tab, between Shelf and Tonight', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  const labels = await page.locator('#quickBar .qbBtn > span:not(.qbCount):not(.qbDot)').allTextContents();
  expect(labels).toEqual(['Shelf', 'Lists', 'Tonight', "What's new", 'Family']);
  await openLists(page);
  await expect(page.locator('#tabLists')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('#listsScreenHeading')).toHaveText('Lists');
});

test('in December, Christmas gets the passport card and opens in list order', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  const hero = page.locator('#listsBody .passport.hero');
  await expect(hero).toContainText('Now showing');
  await expect(hero).toContainText('Christmas movies');
  await expect(hero).toContainText('fit Simon + Nora');
  await expect(page.locator('#listsBody .passport', { hasText: 'Snow day' })).toBeVisible();

  await hero.click();
  await expect(page.locator('#openListName')).toHaveText('Christmas movies');
  await expect(page.locator('#openListName')).toBeFocused();
  await expect(page.locator('#listOpen .coverMeta')).toContainText('Picked by hand');
  await expect(page.locator('#openListRows > li.row').first()).toContainText('Rudolph the Red-Nosed Reindeer');
  await expect(page.locator('#openListRows > li.row').first().locator('.rowNum')).toHaveText('1');
  await expect(page.locator('#openListRows > li.row')).toHaveCount(10);
  await page.locator('#openListShowAllBtn').click();
  expect(await page.locator('#openListRows > li.row').count()).toBeGreaterThan(10);

  await page.locator('#listsBackBtn').click();
  await expect(page.locator('#listsIndex')).toBeVisible();
  await expect(page.locator('#listsBody .passport.hero')).toBeFocused();
});

test('year-round lists sit on themed shelves, and off-season lists use return-date calendars', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await expect(page.locator('#lists-h-story-time')).toContainText('Story time');
  await expect(page.locator('#lists-h-cheer-them-on')).toContainText('Cheer them on');
  await expect(page.locator('#lists-h-later')).toContainText('Coming attractions');
  await expect(page.locator('#lists-h-later')).toContainText('Browse any list now');
  const later = page.locator('#listsBody .returnCalendar', { hasText: 'Summer break' });
  await expect(later.locator('.calendarMonth')).toHaveText('Jun');
  await expect(later.locator('.calendarDay')).toHaveText('1');
  await expect(later.locator('.calendarReturn')).toHaveText('Returns Jun 1');
  await expect(later).toHaveCSS('display', 'grid');
  await expect(later).toHaveCSS('transform', 'none');
});

test('Not seen hides watched films in an opened list', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await page.locator('#listsBody .passport.hero').click();
  const first = page.locator('#openListRows > li.row').first();
  await first.locator('.check').click();
  await page.locator('#openListUnseenBtn').click();
  await expect(page.locator('#openListUnseenBtn')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#openListRows > li.row').first()).not.toContainText('Rudolph the Red-Nosed Reindeer');
});

test('Tonight shows the in-season list and opens it on the Lists tab', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await page.locator('#tabHome').click();
  const card = page.locator('#tonightSeasonCards .seasonCard', { hasText: 'Christmas movies' });
  await expect(card).toContainText('that fit Simon + Nora');
  await expectNoA11yViolations(page, '#tonightSeasonCards');
  await card.click();
  await expect(page.locator('#listsScreen')).toBeVisible();
  await expect(page.locator('#openListName')).toHaveText('Christmas movies');
});

test('out of every season, Tonight shows no list card', async ({ page }) => {
  // Mid-March 2027 falls after Ramadan and before Easter.
  await startOn(page, '2027-03-12T19:00:00');
  await page.locator('#tabHome').click();
  await expect(page.locator('#findTonightPickBtn')).toBeVisible();
  await expect(page.locator('#tonightSeasonCards')).toBeHidden();
});

// Holidays that move each year (Hanukkah, Ramadan, Passover, Easter,
// Thanksgiving) use real date ranges; earlier entries come first on Tonight.
for (const [when, name] of [
  ['2026-11-01T19:00:00', 'Día de los Muertos'],
  ['2026-11-22T19:00:00', 'Thanksgiving movies'],
  ['2027-03-20T19:00:00', 'Easter movies'],
  ['2027-04-20T19:00:00', 'Passover movies'],
]) {
  test(`on ${when.slice(0, 10)}, Tonight and Lists lead with ${name}`, async ({ page }) => {
    await startOn(page, when);
    await watchAsAdultsOnly(page);
    await expect(page.locator('#tonightSeasonCards .seasonCard').first()).toContainText(name);
    await openLists(page);
    await expect(page.locator('#listsBody .passport.hero')).toContainText(name);
  });
}

test('Tonight shows every in-season list, in list order', async ({ page }) => {
  await startOn(page, '2026-12-05T19:00:00');
  await watchAsAdultsOnly(page);
  const names = await page.locator('#tonightSeasonCards .seasonCardName').allTextContents();
  expect(names).toEqual(['Hanukkah movies', 'Christmas movies', 'Snow day']);
});

test('with three lists in season, Tonight still fits a phone screen without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await startOn(page, '2026-12-05T19:00:00');
  await page.locator('#tabHome').click();
  await expect(page.locator('#tonightSeasonCards .seasonCard')).toHaveCount(3);
  await page.evaluate(() => window.scrollTo(0, 0));
  const metrics = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    clientHeight: document.documentElement.clientHeight,
    homeBottom: document.getElementById('homeScreen').getBoundingClientRect().bottom,
    navTop: document.querySelector('.quickBar').getBoundingClientRect().top
  }));
  expect(metrics.scrollHeight).toBeLessThanOrEqual(metrics.clientHeight);
  expect(metrics.homeBottom).toBeLessThanOrEqual(metrics.navTop + 1);
});

test('in late November, Thanksgiving and Christmas both show on Tonight', async ({ page }) => {
  await startOn(page, '2026-11-22T19:00:00');
  await watchAsAdultsOnly(page);
  const names = await page.locator('#tonightSeasonCards .seasonCardName').allTextContents();
  expect(names).toEqual(['Thanksgiving movies', 'Christmas movies']);
});

test('the season card steps aside while a pick is showing', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await page.locator('#tabHome').click();
  await page.locator('#findTonightPickBtn').click();
  await expect(page.locator('#tonightPickTitle')).not.toBeEmpty();
  await expect(page.locator('#tonightSeasonCards')).toBeHidden();
});

test('Tuck it away hides a list on this device until it is put back', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  await page.locator('#listsBody .passport', { hasText: 'Dog movies' }).click();
  await page.locator('#listHideBtn').click();
  await expect(page.locator('#listsIndex')).toBeVisible();
  await expect(page.locator('#listsBody .passport', { hasText: 'Dog movies' })).toHaveCount(0);

  await page.reload();
  await openLists(page);
  await expect(page.locator('#listsBody .passport', { hasText: 'Dog movies' })).toHaveCount(0);
  const tucked = page.locator('#listsBody .tuckedRow', { hasText: 'Dog movies' });
  await expect(tucked).toBeVisible();
  await tucked.getByRole('button', { name: 'Put back Dog movies' }).click();
  await expect(page.locator('#listsBody .passport', { hasText: 'Dog movies' })).toHaveCount(1);
});

test('a list with fewer than 5 titles that fit rests until more do', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await page.evaluate(() => {
    const realLists = curatedLists();
    const nums = MOVIES.slice(0, 4).map(m => m.num);
    window.curatedLists = () => realLists.concat([{ id: 'tiny', name: 'Tiny list', blurb: 'Only four.', copy: 'Small.', pins: nums }]);
  });
  await openLists(page);
  await expect(page.locator('#listsBody .listCover', { hasText: 'Tiny list' })).toHaveCount(0);
  await expect(page.locator('#listsBody .tucked')).toContainText('resting');
  await expect(page.locator('#listsBody .passport', { hasText: 'Good teammates' })).toHaveCount(1);
});

test('Shelf points to the Lists tab', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await page.locator('#tabBrowse').click();
  await page.locator('#listsTeaser').click();
  await expect(page.locator('#listsScreen')).toBeVisible();
  await expect(page.locator('#listsScreenHeading')).toBeFocused();
});

test('passport cards show poster fans while compact seasonal contexts keep decorative icons', async ({ page }) => {
  await stubPosters(page);
  await startOn(page, '2026-12-18T19:00:00');
  await page.locator('#tabHome').click();
  await expect(page.locator('#tonightSeasonCards .seasonCard')).toHaveCount(2);
  await expect(page.locator('#tonightSeasonCards .seasonCard .listIcon[aria-hidden="true"] svg')).toHaveCount(2);
  await openLists(page);
  const passports = page.locator('#listsBody .passport');
  const passportCount = await passports.count();
  expect(passportCount).toBeGreaterThan(10);
  await expect(page.locator('#listsBody .passport .ppFan[aria-hidden="true"]')).toHaveCount(passportCount);
  const fanSizes = await passports.evaluateAll(cards => cards.map(card => ({
    actual: card.querySelectorAll('.ppFanPoster').length,
    expected: Math.min(3, listIndices(listById(card.dataset.list)).filter(idx => MOVIE_POSTERS[MOVIES[idx].num]).length),
  })));
  for (const { actual, expected } of fanSizes) expect(actual).toBe(expected);
  const frameCount = fanSizes.reduce((sum, fan) => sum + fan.expected, 0);
  expect(frameCount).toBeGreaterThan(0);
  await expect(page.locator('#listsBody .passport .ppFanPoster img')).toHaveCount(frameCount);
  const returnCards = page.locator('#listsBody .returnCalendar');
  const returnCount = await returnCards.count();
  await expect(page.locator('#listsBody .returnCalendar .medal[aria-hidden="true"] svg')).toHaveCount(returnCount);
});

test('a poster fan follows the collection lead-title order', async ({ page }) => {
  await stubPosters(page);
  await startOn(page, '2026-11-16T19:00:00');
  await watchAsAdultsOnly(page);
  await openLists(page);
  const card = page.locator('#listsBody .passport', { hasText: 'Black joy, family and big dreams' });
  const actual = await card.locator('.ppFanPoster img').evaluateAll(images => images.map(image => image.getAttribute('src')));
  const expected = await page.evaluate(() => {
    const list = listById('black-joy-family-big-dreams');
    return list.pins.map(num => MOVIE_POSTERS[num]).filter(Boolean).slice(0, 3).map(art => art.u ?? art.tmdb.u);
  });
  expect(actual).toEqual(expected);
  expect(await card.locator('.ppFanPoster img').evaluateAll(images => images.map(image => image.getAttribute('alt')))).toEqual(['', '', '']);
});

const posterPixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

const posterUrl = /^https:\/\/(?:upload\.wikimedia\.org|image\.tmdb\.org)\//;

// Serve poster images from both hosts as a 1x1 PNG and record the URLs.
async function stubPosters(page){
  const requested = [];
  await page.route(posterUrl, route => {
    requested.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'image/png', body: posterPixel });
  });
  return requested;
}

test('collections show themed artwork when posters are unmapped or all requests fail', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await omitMappedPosters(page, [1179, 1180, 1181]); // Thanksgiving films
  await page.route(posterUrl, route => route.abort('failed'));
  await startOn(page, '2026-11-26T19:00:00');
  await openLists(page);

  const thanksgiving = page.locator('#listsBody .passport[data-list="thanksgiving"]');
  await expect(thanksgiving.locator('.ppCollectionArt [data-list-icon="thanksgiving"] svg')).toBeVisible();
  await expect(thanksgiving.locator('.ppBadge')).toHaveText('Now showing');
  await expect(thanksgiving.locator('.ppFanPoster')).toHaveCount(0);

  const christmas = page.locator('#listsBody .passport[data-list="christmas"]');
  await expect(christmas.locator('.ppFan img')).toHaveCount(0);
  await expect(christmas.locator('.ppCollectionArt [data-list-icon="christmas"] svg')).toBeVisible();

  await thanksgiving.click();
  await expect(page.locator('#listOpen .ppCollectionArt [data-list-icon="thanksgiving"] svg')).toBeVisible();
});

test('the first successful poster replaces themed artwork and failed posters leave the fan', async ({ page }) => {
  await page.route(posterUrl, route => route.abort('failed'));
  let releasePoster;
  const posterReady = new Promise(resolve => {
    releasePoster = resolve;
  });
  await page.route('https://upload.wikimedia.org/**/Charlie_Brown_Christmas.jpg', async route => {
    await posterReady;
    await route.fulfill({ status: 200, contentType: 'image/png', body: posterPixel });
  });
  try {
    await page.clock.setFixedTime(new Date('2026-11-26T19:00:00'));
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await setupSampleFamily(page);
    await openLists(page);
    const christmas = page.locator('#listsBody .passport[data-list="christmas"]');
    await expect(christmas.locator('.ppCollectionArt')).toBeVisible();
    await expect(christmas.locator('.ppFanPoster')).toHaveCount(1);
    await expect(christmas.locator('.ppFanPoster')).toHaveCSS('opacity', '0');
    releasePoster();

    await expect(christmas.locator('.ppFanPoster.hasLoadedPoster img')).toBeVisible();
    await expect(christmas.locator('.ppCollectionArt')).toBeHidden();
    await expect(christmas.locator('.ppFanPoster')).toHaveCount(1);
  } finally {
    releasePoster();
  }
});

test('Passover centers its only poster and shows decorative placeholders beside the full movie titles', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await stubPosters(page);
  await page.route('https://image.tmdb.org/**', route => route.abort('failed'));
  await startOn(page, '2026-11-26T19:00:00');
  await watchAsAdultsOnly(page);
  await openLists(page);
  await page.locator('#listsBody .returnCalendar[data-list="passover"]').click();

  const fan = page.locator('#listOpen .ppFan');
  const poster = fan.locator('.ppFanPoster.hasLoadedPoster');
  await expect(fan.locator('.ppFanPoster')).toHaveCount(1);
  await expect(poster.locator('img')).toHaveAttribute('src', /Prince_of_egypt_ver2\.jpg$/);
  await expect(poster).toHaveCSS('transform', 'none');
  const centerOffset = await poster.evaluate(element => {
    const frame = element.getBoundingClientRect();
    const fan = element.parentElement.getBoundingClientRect();
    return Math.abs(frame.left + frame.width / 2 - (fan.left + fan.width / 2));
  });
  expect(centerOffset).toBeLessThan(1);

  const rows = page.locator('#openListRows > li.row');
  await expect(rows.locator('.title')).toHaveText([
    "Passover at Bubbe's (1998)", 'The Prince of Egypt (1998)', 'The Ten Commandments (1956)', 'The Ten Commandments (2007)',
  ]);
  const placeholders = rows.locator('.posterFallback');
  await expect(placeholders).toHaveCount(3);
  for (const placeholder of await placeholders.all()) {
    await expect(placeholder).toBeVisible();
    await expect(placeholder).toBeEmpty();
    await expect(placeholder).toHaveAttribute('aria-hidden', 'true');
  }
});

test('Passover uses TMDB for unmapped and failed Wikimedia artwork in the fan, rows, and viewer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await stubPosters(page);
  await page.route('https://upload.wikimedia.org/**/Prince_of_egypt_ver2.jpg', route => route.abort('failed'));
  await page.route('https://image.tmdb.org/t/p/w500/**', route =>
    route.fulfill({ status: 200, contentType: 'image/png', body: posterPixel }));
  await startOn(page, '2026-11-26T19:00:00');
  await watchAsAdultsOnly(page);
  await openLists(page);
  await page.locator('#listsBody .returnCalendar[data-list="passover"]').click();

  const tmdb = /^https:\/\/image\.tmdb\.org\/t\/p\/w500\//;
  const fan = page.locator('#listOpen .ppFanPoster.hasLoadedPoster img');
  await expect(fan).toHaveCount(3);
  for (const poster of await fan.all()) await expect(poster).toHaveAttribute('src', tmdb);

  const rows = page.locator('#openListRows > li.row');
  await expect(rows.locator('.posterZoom:enabled img')).toHaveCount(4);
  await expect(rows.locator('.posterFallback')).toHaveCount(0);
  const princePoster = rows.filter({ hasText: 'The Prince of Egypt' }).locator('.posterZoom');
  const src = await princePoster.locator('img').getAttribute('src');
  expect(src).toMatch(tmdb);
  await expect(princePoster.locator('img')).toHaveAttribute('referrerpolicy', 'no-referrer');
  await princePoster.click();
  await expect(page.locator('#posterViewer')).toBeVisible();
  await expect(page.locator('#posterViewerImg')).toHaveAttribute('src', src);
});

test('the rental wall separates the poster from the label at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 710 });
  await stubPosters(page);
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  const hero = page.locator('#listsBody .passport.hero');
  const cover = hero.locator('.ppCaseCover');
  const caption = hero.locator('.ppCaption');
  await expect(cover).toHaveAttribute('aria-hidden', 'true');
  await expect(cover.locator('.ppName, .ppBadge')).toHaveCount(0);
  await expect(caption.locator('.ppName')).toHaveText('Christmas movies');
  await expect(caption.locator('.ppBadge')).toHaveText('Now showing');
  await expect(caption).toContainText('fit Simon + Nora');
  await expect(caption.locator('.ppSub')).toHaveCount(0);
  const posters = cover.locator('.ppFan .ppFanPoster.hasLoadedPoster');
  await expect(posters).toHaveCount(3);
  await expect(posters.nth(0)).toBeVisible();
  await expect(posters.nth(0).locator('img')).toHaveCSS('object-fit', 'contain');
  await expect(posters.nth(1)).toBeHidden();
  await expect(posters.nth(2)).toBeHidden();
  const [art, label] = await Promise.all([cover.boundingBox(), caption.boundingBox()]);
  expect(label.y).toBeGreaterThan(art.y + art.height);
  await expect(hero).toHaveAccessibleName(/Christmas movies.*fit Simon/);
});

test('the top two list cards load their posters first, and the rest wait until scrolled to', async ({ page }) => {
  await stubPosters(page);
  await startOn(page, '2026-12-18T19:00:00');
  await openLists(page);
  const fans = page.locator('#listsBody .passport .ppFan');
  for (const i of [0, 1]) {
    const attrs = await fans.nth(i).locator('img').evaluateAll(imgs => imgs.map(img => [img.loading, img.getAttribute('fetchpriority')]));
    expect(attrs.length).toBeGreaterThan(0);
    expect(attrs.every(([loading, priority]) => loading === 'eager' && priority === 'high')).toBe(true);
  }
  const later = await fans.nth(4).locator('img').evaluateAll(imgs => imgs.map(img => img.loading));
  expect(later.every(loading => loading === 'lazy')).toBe(true);
});

test('after load, the app warms the top list posters before Lists is opened', async ({ page }) => {
  const requested = await stubPosters(page);
  await startOn(page, '2026-12-18T19:00:00');
  const expected = await page.evaluate(() => topListsForWarmup()
    .flatMap(list => listFanMovies(list))
    .map(movie => MOVIE_POSTERS[movie.num])
    .map(art => art.u ?? art.tmdb.u));
  expect(expected.length).toBeGreaterThan(0);
  await page.evaluate(() => warmListPosters());
  await expect.poll(() => expected.every(url => requested.includes(url))).toBe(true);
  await expect(page.locator('#listsScreen')).toBeHidden();
});

test('during Hanukkah, Tonight offers the Hanukkah list, and Christmas comes back after', async ({ page }) => {
  await startOn(page, '2026-12-05T19:00:00');
  await watchAsAdultsOnly(page);
  await expect(page.locator('#tonightSeasonCards')).toContainText('Hanukkah movies');
  await page.locator('#tonightSeasonCards .seasonCard', { hasText: 'Hanukkah movies' }).click();
  await expect(page.locator('#openListName')).toHaveText('Hanukkah movies');
  await expect(page.locator('#openListRows > li.row').first()).toContainText('Lights');
});

test('after Hanukkah ends, its card leaves and Christmas leads', async ({ page }) => {
  await startOn(page, '2026-12-14T19:00:00');
  await watchAsAdultsOnly(page);
  await expect(page.locator('#tonightSeasonCards')).not.toContainText('Hanukkah');
  await expect(page.locator('#tonightSeasonCards .seasonCard').first()).toContainText('Christmas movies');
});

test('the Hanukkah list still shows for young kids when only 2 of its films fit', async ({ page }) => {
  await startOn(page, '2026-12-05T19:00:00');
  expect(await page.evaluate(() => listFitCount(listById('hanukkah')))).toBe(2);
  await page.locator('#tabHome').click();
  await expect(page.locator('#tonightSeasonCards')).toContainText('Hanukkah movies');
  await expect(page.locator('#tonightSeasonCards')).toContainText('2 that fit Simon + Nora');
});

test('the season card count follows who is watching', async ({ page }) => {
  await startOn(page, '2026-12-18T19:00:00');
  await page.locator('#tabHome').click();
  await expect(page.locator('#tonightSeasonCards')).toContainText('fit Simon + Nora');
  await watchAsAdultsOnly(page);
  await expect(page.locator('#tonightSeasonCards')).not.toContainText('Simon');
  await expect(page.locator('#tonightSeasonCards')).toContainText('films');
});

test('the seven new community, family and curiosity lists are available', async ({ page }) => {
  await startOn(page, '2026-11-16T19:00:00');
  await watchAsAdultsOnly(page);
  await openLists(page);

  for (const name of [
    'Muslim kids at the center',
    'Sibling teams',
    'Girls lead the way',
    'Food, family and the table',
    'Inventors and problem-solvers',
    'Around the world'
  ]) {
    await expect(page.locator('#listsBody .passport', { hasText: name })).toHaveCount(1);
  }
  await expect(page.locator('#listsBody .returnCalendar', { hasText: 'Ramadan & Eid' })).toHaveCount(1);
});

test('sports and family-representation collections are all available', async ({ page }) => {
  await startOn(page, '2026-11-16T19:00:00');
  await watchAsAdultsOnly(page);
  await openLists(page);

  for (const name of [
    'Nothing but net',
    'The beautiful game',
    'Friday night football',
    'Ice, snow and underdogs',
    'Wheels and waves',
    'Girls in the game',
    'Black joy, family and big dreams',
    'Latino families, many stories',
    'Asian families, many stories',
    'More than one culture at home',
    'Families with pride'
  ]) {
    await expect(page.locator('#listsBody .passport', { hasText: name })).toHaveCount(1);
  }
});

test('representation collections open with a deliberate lead title', async ({ page }) => {
  await startOn(page, '2026-11-16T19:00:00');
  await watchAsAdultsOnly(page);
  await openLists(page);

  for (const [listName, firstTitle] of [
    ['Black joy, family and big dreams', 'The Princess and the Frog'],
    ['Latino families, many stories', 'Encanto'],
    ['Asian families, many stories', 'Over the Moon'],
    ['More than one culture at home', 'Yes Day'],
    ['Families with pride', 'Strange World']
  ]) {
    await page.locator('#listsBody .passport', { hasText: listName }).click();
    await expect(page.locator('#openListRows > li.row').first()).toContainText(firstTitle);
    await page.locator('#listsBackBtn').click();
  }
});

test('during Ramadan, Tonight opens Ramadan nights and Eid mornings with American Eid first', async ({ page }) => {
  await startOn(page, '2027-02-08T19:00:00');
  await watchAsAdultsOnly(page);
  await expect(page.locator('#tonightSeasonCards')).toContainText('Ramadan nights and Eid mornings');
  await page.locator('#tonightSeasonCards .seasonCard', { hasText: 'Ramadan' }).click();
  await expect(page.locator('#openListName')).toHaveText('Ramadan nights and Eid mornings');
  await expect(page.locator('#openListRows > li.row').first()).toContainText('American Eid');
});

for (const scheme of ['light', 'dark']) {
  test.describe(`with a ${scheme} OS preference`, () => {
    test.use({ colorScheme: scheme });

    test('the Lists tab, an opened list and Shelf pass axe', async ({ page }) => {
      await startOn(page, '2026-12-05T19:00:00');
      await openLists(page);
      await expectNoA11yViolations(page, '#listsScreen');
      await page.locator('#listsBody .passport').first().click();
      // Check the opened list once the passport flight and its fade-in are done.
      await settleAnimations(page);
      await expectNoA11yViolations(page, '#listsScreen');
      await page.locator('#tabBrowse').click();
      await expectNoA11yViolations(page, '#browseScreen');
    });
  });
}

test('Lunar New Year leads Tonight in early February and leaves after the Lantern Festival', async ({ page }) => {
  await startOn(page, '2027-02-08T19:00:00');
  await watchAsAdultsOnly(page);
  const names = await page.locator('#tonightSeasonCards .seasonCardName').allTextContents();
  expect(names).toEqual(['Lunar New Year movies', 'Ramadan nights and Eid mornings', 'Snow day']);
  await page.clock.setFixedTime(new Date('2027-02-21T19:00:00'));
  await page.reload();
  await expect(page.locator('#tonightSeasonCards .seasonCard').first()).toBeVisible();
  await expect(page.locator('#tonightSeasonCards')).not.toContainText('Lunar New Year');
});
