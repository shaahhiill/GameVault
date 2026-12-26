import {expect, test, type Page} from '@playwright/test';

const bag = (page: Page) => page.getByRole('button', {name: /^Open bag/});
/** Resolves once React has taken over the page. WebKit takes longest. */
const ready = (page: Page) => page.waitForFunction(() => Object.keys(document.querySelector('main button, main input') ?? {}).some((key) => key.startsWith('__reactProps')));
const cards = (page: Page) => page.locator('main article article');

test('filters live in the address and survive a reload', async ({page}) => {
  await page.goto('/games/');
  await expect(page.getByText('30 games', {exact: true})).toBeVisible();
  await ready(page);
  await page.getByRole('combobox', {name: 'Genre'}).click();
  await page.getByRole('option', {name: 'Racing'}).click();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/genre=Racing/);
  await expect(cards(page)).toHaveCount(3);
  await page.reload();
  await expect(cards(page)).toHaveCount(3);
  await page.getByRole('button', {name: 'Clear filters'}).click();
  await expect(cards(page)).toHaveCount(30);
  await expect(page).toHaveURL(/\/games\/$/);
});

test('a category link from the home page opens the filtered list', async ({page}) => {
  await page.goto('/');
  await page.getByRole('link', {name: /Memory/}).click();
  await expect(page).toHaveURL(/pc-parts\/\?type=Memory/);
  await expect(cards(page)).toHaveCount(4);
});

test('search finds products and handles no matches', async ({page}) => {
  await page.goto('/search/');
  await ready(page);
  const field = page.getByRole('main').getByRole('searchbox');
  await field.fill('gta 5');
  await field.press('Enter');
  await expect(page.getByRole('main').getByText('2 results for “gta 5”', {exact: true})).toBeVisible();
  await expect(cards(page).first()).toContainText('Grand Theft Auto V');
  await expect(field).toBeFocused();
  await field.fill('<img src=x onerror=alert(1)>');
  await field.press('Enter');
  await expect(page.getByRole('heading', {name: 'No matches'})).toBeVisible();
  await expect(page.locator('img[src="x"]')).toHaveCount(0);
});

test('saved items can all be added to the bag', async ({page}) => {
  await page.goto('/product/elden-ring/');
  await page.getByRole('button', {name: 'Save for later'}).click();
  await page.goto('/product/xbox-series-s/');
  await page.getByRole('button', {name: 'Save for later'}).click();
  await page.goto('/saved/');
  await expect(cards(page)).toHaveCount(2);
  await page.getByRole('button', {name: 'Add all to bag'}).click();
  const drawer = page.getByRole('dialog', {name: 'Your bag'});
  await expect(drawer.getByText('Rs 134,500')).toBeVisible();
});

test('the bag keeps its contents, changes quantity and removes', async ({page}) => {
  await page.goto('/product/grand-theft-auto-v/');
  await page.getByRole('button', {name: 'Add to bag', exact: true}).click();
  await expect(bag(page)).toHaveAccessibleName('Open bag, 1 item');
  await page.reload();
  await expect(bag(page)).toHaveAccessibleName('Open bag, 1 item');
  await bag(page).click();
  const drawer = page.getByRole('dialog', {name: 'Your bag'});
  await drawer.getByRole('button', {name: 'Add one Grand Theft Auto V'}).click();
  await expect(drawer.getByText('Rs 19,000').first()).toBeVisible();
  await drawer.getByRole('button', {name: 'Remove Grand Theft Auto V'}).click();
  await expect(drawer.getByRole('heading', {name: 'Your bag is empty'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
});

test('checkout checks the details, then places a demo order', async ({page}) => {
  await page.goto('/product/playstation-5/');
  await page.getByRole('button', {name: 'Add to bag', exact: true}).click();
  await page.goto('/checkout/');
  await page.getByRole('button', {name: 'Place demo order'}).click();
  await expect(page.getByLabel('Full name')).toBeFocused();
  await expect(page.getByText('Enter your full name', {exact: true})).toBeVisible();
  await expect(page.getByText('Enter your town or city', {exact: true})).toBeVisible();

  await page.getByLabel('Full name').fill('<b>Nimal</b> Perera');
  await page.getByLabel('Email').fill('nimal@shop.lk');
  await page.getByLabel('Phone').fill('077 123 4567');
  await page.getByRole('radio', {name: /GameVault Summit/}).check({force: true});
  await expect(page.getByLabel('Street address')).toHaveCount(0);
  await page.getByRole('button', {name: 'Place demo order'}).click();

  await expect(page.getByRole('heading', {name: 'Demo order placed'})).toBeVisible();
  await expect(page.getByText('<b>Nimal</b> Perera')).toBeVisible();
  await expect(page.getByRole('main').getByText(/GameVault Summit/)).toBeVisible();
  await expect(bag(page)).toHaveAccessibleName('Open bag, 0 items');
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('nimal@shop.lk');
});

for (const device of ['light', 'dark'] as const) {
  test(`theme follows a ${device} device, and a choice is remembered`, async ({page}) => {
    const other = device === 'light' ? 'dark' : 'light';
    const colours = {light: 'rgb(244, 245, 247)', dark: 'rgb(18, 19, 22)'};
    const body = page.locator('body');
    await page.emulateMedia({colorScheme: device});
    await page.goto('/');
    await expect(body).toHaveCSS('background-color', colours[device]);
    await page.getByRole('button', {name: `Use ${other} theme`}).click();
    await expect(body).toHaveCSS('background-color', colours[other]);
    await page.goto('/games/');
    await expect(body).toHaveCSS('background-color', colours[other]);
    await page.getByRole('radio', {name: 'Device'}).click({force: true});
    await expect(body).toHaveCSS('background-color', colours[device]);
  });
}

test('the hero changes game', async ({page}) => {
  await page.goto('/');
  const hero = page.getByRole('region', {name: 'Selected games'});
  await expect(hero.getByText('Marvel’s Spider-Man 2')).toBeVisible();
  await hero.getByRole('button', {name: 'Next game'}).click();
  await expect(hero.getByText('Cyberpunk 2077')).toBeVisible();
});

test('old addresses lead to the new pages', async ({request}) => {
  for (const [old, now] of [['/About%20Us.html', '/stores/'], ['/Queries%20and%20Faq.html', '/help/'], ['/Order.html', '/checkout/']] as const) {
    expect(new URL((await request.get(old)).url()).pathname).toBe(now);
  }
});
