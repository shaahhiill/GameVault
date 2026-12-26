import {expect, test, type Page} from '@playwright/test';
import {routes, seed} from './routes';

const widths = [320, 360, 390, 430, 640, 768, 1024, 1100, 1280, 1440, 1920, 2560];

/** Waits until the new size is drawn. Before that, Chromium can report the new width with the old width's styles. */
const resize = async (page: Page, width: number) => {
  await page.setViewportSize({width, height: 900});
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
};

for (const colorScheme of ['light', 'dark'] as const) {
  for (const route of routes) {
    test(`${route} fits every width in ${colorScheme}`, async ({page}) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(`error: ${error.message}`));
      page.on('console', (message) => {
        if (['error', 'warning'].includes(message.type()) && !message.location().url.includes('google') && !(route === '/missing/' && message.text().includes('404'))) problems.push(`console: ${message.text()}`);
      });
      page.on('response', (response) => {
        if (response.status() >= 400 && !response.url().endsWith('/missing/') && response.url().includes('127.0.0.1')) problems.push(`${response.status()} ${response.url()}`);
      });
      await page.route('https://www.google.com/**', (request) => request.abort());
      await page.addInitScript(seed);
      await page.emulateMedia({colorScheme, reducedMotion: 'reduce'});
      await page.setViewportSize({width: 1280, height: 900});
      await page.goto(route);
      await page.waitForLoadState('networkidle');

      for (const width of widths) {
        await resize(page, width);
        problems.push(
          ...(await page.evaluate((at) => {
            const found: string[] = [];
            const root = document.documentElement;
            const visible = [...document.querySelectorAll<HTMLElement>('main *, header *, footer *')].filter((element) => element.checkVisibility({opacityProperty: true}) && element.getClientRects().length > 0);
            // The side shields on the home page must stay clear of the headline.
            const lines = [...document.querySelectorAll('h1, h1 + p')].flatMap((element) => {
              const range = document.createRange();
              range.selectNodeContents(element);
              return [...range.getClientRects()];
            });
            for (const shield of document.querySelectorAll('li[data-offset="0"], li[data-offset="1"], li[data-offset="-1"]')) {
              const box = shield.getBoundingClientRect();
              if (lines.some((line) => line.right > box.left && line.left < box.right && line.bottom > box.top && line.top < box.bottom)) found.push(`${at}: a shield covers the headline`);
            }
            if (root.scrollWidth > root.clientWidth) found.push(`${at}: page scrolls sideways (${root.scrollWidth})`);
            for (const element of visible) {
              const box = element.getBoundingClientRect();
              const style = getComputedStyle(element);
              const text = element.childElementCount === 0 ? element.textContent?.trim() : '';
              const isHidden = style.clipPath !== 'none' || box.width <= 1;
              // Text must stay on the page and inside its own box.
              if (text && !isHidden && !element.closest('[aria-hidden=true]')) {
                // A wide comparison scrolls inside its own box.
                if (!element.closest('[data-scrolls]') && (box.left < -1 || box.right > root.clientWidth + 1)) found.push(`${at}: "${text.slice(0, 40)}" leaves the page`);
                if (element.scrollWidth > element.clientWidth + 1 && style.overflowX !== 'visible' && element.clientWidth > 0) found.push(`${at}: "${text.slice(0, 40)}" is cut off`);
                if (parseFloat(style.fontSize) < 12) found.push(`${at}: "${text.slice(0, 40)}" is ${style.fontSize}`);
              }
              // Inside a field or segmented control, the whole control takes the press.
              const target = (element.closest('.astryx-text-input, .astryx-selector, .astryx-multi-selector, .astryx-segmented-control') ?? element).getBoundingClientRect();
              if (element.matches('header button, header a') && (box.left < -1 || box.right > root.clientWidth + 1)) found.push(`${at}: "${element.getAttribute('aria-label') ?? element.textContent}" leaves the page`);
              if (element.matches('button, a[class*=astryx-button], [role=combobox]') && Math.min(target.height, target.width) < 43.5) found.push(`${at}: "${element.getAttribute('aria-label') ?? element.textContent}" is only ${box.width.toFixed()}x${box.height.toFixed()}`);
            }
            return found;
          }, width)),
        );
      }
      const broken = await page.evaluate(async () => {
        const images = [...document.images];
        images.forEach((image) => (image.loading = 'eager'));
        await Promise.all(images.map((image) => image.decode().catch(() => {})));
        return images.filter((image) => image.naturalWidth === 0).map((image) => image.currentSrc);
      });
      expect([...problems, ...broken]).toEqual([]);
    });
  }
}

test('buttons, cards and headings look the same on every page and width', async ({page}) => {
  await page.addInitScript(seed);
  await page.emulateMedia({reducedMotion: 'reduce'});
  const looks: Record<string, Set<string>> = {};
  for (const route of routes) {
    await page.goto(route);
    for (const width of [390, 768, 1440]) {
      await resize(page, width);
      const found = await page.evaluate((at) => {
        const read = (element: Element, ...keys: string[]) => keys.map((key) => getComputedStyle(element).getPropertyValue(key)).join(' ');
        const out: [string, string][] = [];
        for (const button of document.querySelectorAll('.astryx-button')) {
          if (!button.checkVisibility() || (button as HTMLButtonElement).disabled) continue;
          const iconOnly = button.textContent?.trim() === '' ? ' icon' : '';
          out.push([`button ${button.getAttribute('data-variant')} ${button.getAttribute('data-size')}${iconOnly}`, read(button, 'height', 'border-radius', 'font-size', 'font-weight', 'font-family', 'color', 'background-color', 'padding-left')]);
        }
        for (const card of document.querySelectorAll('article article')) {
          const [figure, heading] = [card.querySelector('figure')!, card.querySelector('h3')!];
          out.push(['card', `${read(figure, 'border-radius', 'aspect-ratio')} ${read(heading, 'font-size', 'font-weight', 'color', 'font-family')}`]);
        }
        const title = document.querySelector('h1');
        if (title && location.pathname !== '/') out.push([`page title ${at}`, read(title, 'font-size', 'font-weight', 'letter-spacing', 'color')]);
        out.push(['font', [...new Set([...document.querySelectorAll('main *')].map((element) => getComputedStyle(element).fontFamily))].join(' | ')]);
        return out;
      }, width);
      for (const [name, look] of found) (looks[name] ??= new Set()).add(look);
    }
  }
  const different = Object.entries(looks).filter(([, set]) => set.size > 1).map(([name, set]) => [name, ...set]);
  expect(different).toEqual([]);
});
