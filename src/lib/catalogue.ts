import {products, type Console, type Game, type Part, type Product} from '@/data/products';
import {formatDate} from './format';

export const bySlug = new Map(products.map((product) => [product.slug, product]));

export const isGame = (product: Product): product is Game => product.category === 'game';
export const isUpcoming = (product: Product) => isGame(product) && product.released === null;

export const games = products.filter(isGame).filter((game) => !isUpcoming(game));
export const upcoming = products.filter(isGame).filter(isUpcoming);
export const consoles = products.filter((product): product is Console => product.category === 'console');
export const parts = products.filter((product): product is Part => product.category === 'part');
export const partBrands = [...new Set(parts.map((part) => part.brand))].sort();

export const section = {
  game: {label: 'Games', href: '/games/'},
  console: {label: 'Consoles', href: '/consoles/'},
  part: {label: 'PC parts', href: '/pc-parts/'},
} as const;

/** The one line of context under a product name. */
export function descriptor(product: Product): string {
  if (product.category === 'game') return product.genres.join(', ');
  return product.category === 'console' ? 'Console' : product.type.replace(/s$/, '');
}

/** The details shown on a product's page and in a comparison. */
export function facts(product: Product): [label: string, value: string][] {
  if (product.category !== 'game') return [['Brand', product.brand], ...product.specs];
  return [
    ['Platforms', product.platforms.join(', ')],
    ['Genre', product.genres.join(', ')],
    ['Released', product.released ? formatDate(product.released) : 'Date to be announced'],
  ];
}

export const sorts = [
  {value: 'featured', label: 'Featured'},
  {value: 'price-low', label: 'Price, low to high'},
  {value: 'price-high', label: 'Price, high to low'},
  {value: 'name', label: 'Name, A to Z'},
  {value: 'newest', label: 'Newest first'},
];

/** Items without a price always go last, whichever way the prices run. */
export function sortProducts<T extends Product>(items: T[], sort: string): T[] {
  const released = (item: Product) => (isGame(item) ? (item.released ?? '') : '');
  const byPrice = (direction: 1 | -1) => (a: T, b: T) =>
    a.price === null || b.price === null
      ? Number(a.price === null) - Number(b.price === null)
      : (a.price - b.price) * direction;

  switch (sort) {
    case 'price-low':
      return items.toSorted(byPrice(1));
    case 'price-high':
      return items.toSorted(byPrice(-1));
    case 'name':
      return items.toSorted((a, b) => a.name.localeCompare(b.name));
    case 'newest':
      return items.toSorted((a, b) => released(b).localeCompare(released(a)));
    default:
      return items;
  }
}

const normalise = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const searchIndex = products.map((product) => ({
  product,
  // A match on name or type outranks one in the description.
  name: normalise(`${product.name} ${descriptor(product)}`),
  text: normalise(
    [
      product.name,
      product.summary,
      section[product.category].label,
      descriptor(product),
      ...(product.category === 'game' ? product.platforms : [product.brand]),
      ...(product.category === 'game' ? [] : product.specs.flat()),
    ].join(' '),
  ),
}));

/** Common short names, so "gta 5" and "ps5" work. */
const synonyms: Record<string, string> = {
  gta: 'grand theft auto', ps5: 'playstation 5', ps4: 'playstation 4', cod: 'call of duty', ac: 'assassins creed',
  rdr2: 'red dead redemption 2', gpu: 'graphics card', cpu: 'processor', ram: 'memory', nfs: 'need for speed',
  gt7: 'gran turismo 7', spiderman: 'spider man', watchdogs: 'watch dogs', wd: 'western digital',
};

/** Every word must match the start of a word in the product. Name matches come first. */
export function searchProducts(query: string): Product[] {
  const words = normalise(query).split(' ').filter(Boolean).flatMap((word) => (synonyms[word] ?? word).split(' '));
  if (words.length === 0) return [];
  // "gta 5" should find "Grand Theft Auto V".
  const roman: Record<string, string> = {'5': 'v', '6': 'vi'};
  const has = (text: string, word: string) =>
    ` ${text}`.includes(` ${word}`) || (roman[word] !== undefined && ` ${text} `.includes(` ${roman[word]} `));

  return searchIndex
    .filter((entry) => words.every((word) => has(entry.text, word)))
    .toSorted((a, b) => Number(words.every((word) => has(b.name, word))) - Number(words.every((word) => has(a.name, word))))
    .map((entry) => entry.product);
}

/** Same type first, then the same category. */
export function relatedTo(product: Product, count = 5): Product[] {
  const score = (other: Product) => {
    if (product.category === 'game' && other.category === 'game') return other.genres.filter((genre) => product.genres.includes(genre)).length;
    if (product.category === 'part' && other.category === 'part') return other.type === product.type ? 1 : 0;
    return 0;
  };
  return products
    .filter((other) => other.slug !== product.slug && other.category === product.category && !isUpcoming(other))
    .toSorted((a, b) => score(b) - score(a))
    .slice(0, count);
}
