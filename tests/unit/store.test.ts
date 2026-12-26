import {existsSync} from 'node:fs';
import {describe, expect, it} from 'vitest';
import images from '@/data/images.json';
import {products} from '@/data/products';
import {buildIssues, buildTotal, choicesFor, parseBuild, type Build} from '@/lib/builder';
import {cartCount, cartLines, cartTotal, MAX_QUANTITY, parseCart, parseSaved, withQuantity} from '@/lib/cart';
import {addCompared, compareRows, parseCompared} from '@/lib/compare';
import {games, parts, relatedTo, searchProducts, sortProducts, upcoming} from '@/lib/catalogue';
import {createOrder, emptyDetails, parseOrder, validateDetails} from '@/lib/checkout';
import {applySelection, readSelection} from '@/lib/filters';
import {formatDate, formatPrice} from '@/lib/format';

describe('catalogue', () => {
  it('has unique slugs and an image for every product', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    const manifest = images as Record<string, {sizes: number[]; fallback: number}>;
    for (const product of products) {
      for (const key of [product.image, ...('art' in product && product.art ? [product.art] : [])]) {
        const image = manifest[key];
        expect(image, key).toBeDefined();
        for (const size of image!.sizes) expect(existsSync(`public/images/${key}-${size}.avif`), key).toBe(true);
        expect(existsSync(`public/images/${key}-${image!.fallback}.webp`), key).toBe(true);
      }
    }
  });
  it('keeps the original prices', () => {
    const price = (slug: string) => products.find((p) => p.slug === slug)?.price;
    expect([price('grand-theft-auto-v'), price('gran-turismo-7'), price('xbox-series-x'), price('nintendo-switch'), price('nvidia-geforce-rtx-4090'), price('toshiba-p300-2tb')]).toEqual([9500, 17000, 180500, 84900, 595000, 17500]);
  });
  it('separates released and upcoming games', () => {
    expect(upcoming.map((g) => g.slug)).toEqual(['intergalactic']);
    expect(games).toHaveLength(30);
  });
  it('sorts by price with unpriced items last both ways', () => {
    const low = sortProducts(games, 'price-low');
    const high = sortProducts(games, 'price-high');
    expect(low.at(-1)?.slug).toBe('pubg');
    expect(high.at(-1)?.slug).toBe('pubg');
    expect(low[0]!.price).toBe(6900);
    expect(high[0]!.price).toBe(29900);
    expect(sortProducts(games, 'newest')[0]!.slug).toBe('grand-theft-auto-vi');
  });
  it('never relates a product to itself', () => {
    for (const product of products) expect(relatedTo(product)).not.toContain(product);
    expect(relatedTo(products.find((p) => p.slug === 'intel-core-i9-13900k')!).every((p) => p.category === 'part' && p.type === 'Processors')).toBe(true);
  });
});

describe('search', () => {
  const first = (query: string) => searchProducts(query)[0]?.slug;
  it('finds products by name, nickname and spec', () => {
    expect(first('zelda')).toBe('zelda-breath-of-the-wild');
    expect(first('gta 5')).toBe('grand-theft-auto-v');
    expect(first('GTA VI')).toBe('grand-theft-auto-vi');
    expect(first('spiderman')).toBe('spider-man-2');
    expect(first("assassin's")).toBe('assassins-creed-shadows');
    expect(first('ps5 pro')).toBe('playstation-5-pro');
    expect(searchProducts('gpu').slice(0, 6).every((p) => p.category === 'part' && p.type === 'Graphics cards')).toBe(true);
    expect(searchProducts('ddr5').length).toBeGreaterThan(3);
  });
  it('returns nothing for blank or unknown text', () => {
    expect(searchProducts('   ')).toEqual([]);
    expect(searchProducts('<script>alert(1)</script>')).toEqual([]);
  });
});

describe('filters', () => {
  const groups = [
    {id: 'genre', label: 'Genre', options: ['RPG', 'Racing'], valuesOf: (g: (typeof games)[number]) => g.genres},
    {id: 'platform', label: 'Platform', options: ['Xbox'], valuesOf: (g: (typeof games)[number]) => g.platforms},
  ];
  it('ignores unknown values from the URL', () => {
    expect(readSelection(new URLSearchParams('genre=RPG,Nope&platform='), groups)).toEqual({genre: ['RPG'], platform: []});
  });
  it('widens inside a group and narrows across groups', () => {
    const either = applySelection(games, groups, {genre: ['RPG', 'Racing']});
    const both = applySelection(games, groups, {genre: ['RPG', 'Racing'], platform: ['Xbox']});
    expect(either.every((g) => g.genres.includes('RPG') || g.genres.includes('Racing'))).toBe(true);
    expect(both.length).toBeLessThan(either.length);
    expect(both.every((g) => g.platforms.includes('Xbox'))).toBe(true);
  });
});

describe('bag', () => {
  it('adds, totals, caps and removes', () => {
    let cart = withQuantity({}, 'grand-theft-auto-v', 2);
    cart = withQuantity(cart, 'xbox-series-s', 1);
    expect(cartCount(cart)).toBe(3);
    expect(cartTotal(cart)).toBe(9500 * 2 + 118000);
    expect(withQuantity(cart, 'xbox-series-s', 99)['xbox-series-s']).toBe(MAX_QUANTITY);
    expect(cartLines(withQuantity(cart, 'xbox-series-s', 0))).toHaveLength(1);
  });
  it('refuses items that are not for sale', () => {
    expect(withQuantity({}, 'pubg', 1)).toEqual({});
    expect(withQuantity({}, 'intergalactic', 1)).toEqual({});
  });
  it('cleans damaged saved data', () => {
    expect(parseCart({'grand-theft-auto-v': 2.7, nope: 1, 'elden-ring': -4, 'far-cry-6': '3', 'witcher-3': NaN, __proto__: 1})).toEqual({'grand-theft-auto-v': 2});
    for (const bad of [null, [], 'x', 4]) expect(parseCart(bad)).toEqual({});
    expect(parseSaved(['elden-ring', 'elden-ring', 'nope', 3])).toEqual(['elden-ring']);
  });
});

describe('checkout', () => {
  const good = {...emptyDetails, name: 'Nimal Perera', email: 'nimal@shop.lk', phone: '+94 77 123 4567', address: '12 Galle Road', city: 'Colombo'};
  it('accepts valid details, including .lk addresses the old site refused', () => {
    expect(validateDetails(good)).toEqual({});
    expect(validateDetails({...good, name: 'Zoë O’Brien-Silva'})).toEqual({});
  });
  it('reports each bad field', () => {
    expect(Object.keys(validateDetails(emptyDetails)).sort()).toEqual(['address', 'city', 'email', 'name', 'phone']);
    for (const email of ['a', 'a@b', 'a b@c.lk', '@c.lk', 'a@c.']) expect(validateDetails({...good, email}).email, email).toBeDefined();
    for (const phone of ['123', 'abc1234567890', '1'.repeat(16)]) expect(validateDetails({...good, phone}).phone, phone).toBeDefined();
  });
  it('needs no address for store pickup', () => {
    expect(validateDetails({...good, method: 'summit', address: '', city: ''})).toEqual({});
  });
  it('creates an order that survives saving, without contact details', () => {
    const order = createOrder(good, {'elden-ring': 1}, new Date('2026-12-26T00:00:00Z'), () => 0.5);
    expect(order.reference).toMatch(/^GV-[0-9A-Z]{6}$/);
    expect(parseOrder(JSON.parse(JSON.stringify(order)))).toEqual(order);
    expect(JSON.stringify(order)).not.toContain('nimal@shop.lk');
    expect(parseOrder({...order, method: 'drone'})).toBeNull();
    expect(parseOrder({...order, cart: {}})).toBeNull();
  });
});

describe('format', () => {
  it('uses one format for money and dates', () => {
    expect(formatPrice(180500)).toBe('Rs 180,500');
    expect(formatPrice(950)).toBe('Rs 950');
    expect(formatPrice(1234567)).toBe('Rs 1,234,567');
    expect(formatDate('2026-11-19')).toBe('19 November 2026');
  });
});

describe('PC builder', () => {
  const good: Build = {Processors: 'amd-ryzen-5-7600', Motherboards: 'gigabyte-b650-aorus-elite-ax', Memory: 'corsair-vengeance-32gb-ddr5', 'Graphics cards': 'nvidia-geforce-rtx-4060-ti', Storage: 'kingston-nv2-1tb'};
  const titles = (build: Build) => buildIssues(build).map(({status, title}) => `${status}: ${title}`);

  it('accepts parts that fit and adds up the price', () => {
    expect(buildIssues(good)).toEqual([]);
    expect(buildTotal(good)).toBe(62000 + 89000 + 64000 + 195000 + 36000);
    expect(buildIssues({})).toEqual([]);
  });
  it('catches the wrong socket and the wrong memory', () => {
    expect(titles({...good, Processors: 'intel-core-i7-13700k'})).toEqual(['error: The processor does not fit the motherboard']);
    expect(titles({...good, Memory: 'kingston-fury-beast-16gb-ddr4'})).toEqual(['error: The memory does not fit the motherboard']);
  });
  it('warns about what the parts alone do not show', () => {
    expect(titles({Processors: 'intel-core-i5-13400f'})).toEqual(['warning: This processor needs a graphics card']);
    expect(titles({Motherboards: 'msi-a520m-a-pro'})).toEqual(['warning: We do not list an AM4 processor']);
    expect(titles({Motherboards: 'msi-mag-z790-tomahawk-wifi', Memory: 'kingston-fury-beast-16gb-ddr4'})).toEqual(['warning: Check the memory type with a store']);
  });
  it('knows the socket of every processor and board, and the type of all memory', () => {
    for (const part of parts) {
      const labels = part.specs.map(([label]) => label);
      if (part.type === 'Processors') expect(labels, part.slug).toEqual(expect.arrayContaining(['Socket', 'Built-in graphics']));
      if (part.type === 'Motherboards') expect(labels, part.slug).toContain('Socket');
      if (part.type === 'Memory') expect(labels, part.slug).toContain('Type');
    }
  });
  it('lists fitting parts first and says why the rest do not fit', () => {
    const choices = choicesFor('Processors', {Motherboards: 'gigabyte-b650-aorus-elite-ax'});
    expect(choices.map(({reason}) => reason)).toEqual([null, null, null, ...Array(3).fill('Does not fit your motherboard')]);
    // A clash elsewhere in the build is not this part's fault.
    expect(choicesFor('Memory', {...good, Processors: 'intel-core-i7-13700k'})[0]!.reason).toBeNull();
  });
  it('cleans damaged saved data', () => {
    expect(parseBuild({Processors: 'amd-ryzen-5-7600', Memory: 'elden-ring', Storage: 4, Nope: 'x'})).toEqual({Processors: 'amd-ryzen-5-7600'});
    for (const bad of [null, [], 'x']) expect(parseBuild(bad)).toEqual({});
  });
});

describe('compare', () => {
  const item = (slug: string) => products.find((product) => product.slug === slug)!;
  it('keeps to one kind of product and four at most', () => {
    const cards = ['nvidia-geforce-rtx-4090', 'nvidia-geforce-rtx-4080', 'amd-radeon-rx-7900-xt', 'intel-arc-a770-16gb'];
    expect(addCompared(cards.slice(0, 1), item(cards[1]!))).toEqual({slugs: cards.slice(0, 2), outcome: 'added'});
    expect(addCompared(cards, item('nvidia-geforce-rtx-4060-ti'))).toEqual({slugs: cards, outcome: 'full'});
    expect(addCompared(cards, item('playstation-5'))).toEqual({slugs: ['playstation-5'], outcome: 'replaced'});
    expect(parseCompared([...cards, cards[0], 'nvidia-geforce-rtx-4060-ti'])).toEqual(cards);
    expect(parseCompared(['elden-ring', 'nope', 3, 'playstation-5', cards[0]])).toEqual(['playstation-5']);
    expect(parseCompared({})).toEqual([]);
  });
  it('marks differences, including a detail only one product has', () => {
    const rows = compareRows([item('asus-tuf-gaming-b550-plus'), item('msi-mag-z790-tomahawk-wifi')]);
    expect(rows.find(({label}) => label === 'Form factor')).toEqual({label: 'Form factor', values: ['ATX', 'ATX'], isDifferent: false});
    expect(rows.find(({label}) => label === 'Memory')).toEqual({label: 'Memory', values: ['DDR4', null], isDifferent: true});
  });
});
