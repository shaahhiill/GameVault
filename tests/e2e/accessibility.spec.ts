import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';
import {routes, seed} from './routes';

for (const [colorScheme, width] of [['light', 1280], ['dark', 390]] as const) {
  for (const route of routes) {
    test(`${route} passes axe in ${colorScheme} at ${width}`, async ({page}) => {
      await page.route('https://www.google.com/**', (request) => request.abort());
      await page.addInitScript(seed);
      await page.emulateMedia({colorScheme, reducedMotion: 'reduce'});
      await page.setViewportSize({width, height: 900});
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const {violations} = await new AxeBuilder({page}).exclude('iframe').analyze();
      expect(violations.map(({id, nodes}) => `${id}: ${nodes.slice(0, 3).map((node) => `${node.html.slice(0, 120)} ${node.failureSummary?.slice(0, 200)}`).join(' || ')}`)).toEqual([]);
    });
  }
}

test('open drawers pass axe', async ({page}) => {
  await page.addInitScript(seed);
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/');
  for (const name of [/^Open bag/, /^Open menu/]) {
    await page.getByRole('button', {name}).click();
    await page.waitForTimeout(600);
    const {violations} = await new AxeBuilder({page}).analyze();
    expect(violations.map(({id, nodes}) => `${id}: ${nodes[0]?.html.slice(0, 160)}`)).toEqual([]);
    await page.keyboard.press('Escape');
  }
});

test('open search matches and the part list pass axe', async ({page}) => {
  await page.addInitScript(seed);
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.setViewportSize({width: 390, height: 844});
  const check = async () => {
    const {violations} = await new AxeBuilder({page}).analyze();
    expect(violations.map(({id, nodes}) => `${id}: ${nodes[0]?.html.slice(0, 160)}`)).toEqual([]);
  };
  await page.goto('/search/');
  await page.waitForLoadState('networkidle');
  const field = page.getByRole('main').getByRole('combobox', {name: 'Search products'});
  await field.fill('gta');
  await field.press('ArrowDown');
  await check();
  await page.goto('/pc-builder/');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', {name: 'Change processor'}).click();
  await page.waitForTimeout(600);
  await check();
});

test('an order can be placed with the keyboard alone', async ({page, browserName}) => {
  test.skip(browserName === 'webkit', 'Safari moves between links with Option+Tab');
  await page.goto('/product/playstation-5/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', {name: 'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  const tabTo = async (name: string) => {
    for (let step = 0; step < 40; step += 1) {
      await page.keyboard.press('Tab');
      const label = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? (document.activeElement as HTMLInputElement | null)?.labels?.[0]?.textContent ?? document.activeElement?.textContent ?? '');
      if (label.startsWith(name)) return;
    }
    throw new Error(`Could not reach ${name}`);
  };
  await tabTo('Add to bag');
  await page.keyboard.press('Enter');
  await page.goto('/checkout/');
  await expect(page.getByLabel('Full name')).toBeVisible();
  for (const [name, value] of [['Full name', 'Nimal Perera'], ['Email', 'n@shop.lk'], ['Phone', '0771234567'], ['Street address', '12 Galle Road'], ['Town or city', 'Colombo']] as const) {
    await tabTo(name);
    await page.keyboard.type(value);
  }
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', {name: 'Demo order placed'})).toBeVisible();
});
