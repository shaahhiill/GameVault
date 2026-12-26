import {bySlug} from './catalogue';
import {createStore} from './storage';
import type {Product} from '@/data/products';

export const MAX_QUANTITY = 10;

/** Product slug to quantity. Prices are never stored, so they cannot go stale or be edited. */
export type Cart = Record<string, number>;
export type CartLine = {product: Product & {price: number}; quantity: number; total: number};

const canBuy = (product: Product | undefined): product is Product & {price: number} =>
  product !== undefined && product.price !== null;

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(0, Math.trunc(quantity)));

export function parseCart(raw: unknown): Cart {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw).flatMap(([slug, quantity]) =>
      typeof quantity === 'number' && Number.isFinite(quantity) && clamp(quantity) > 0 && canBuy(bySlug.get(slug))
        ? [[slug, clamp(quantity)]]
        : [],
    ),
  );
}

export function withQuantity(cart: Cart, slug: string, quantity: number): Cart {
  const next = {...cart};
  if (clamp(quantity) === 0 || !canBuy(bySlug.get(slug))) delete next[slug];
  else next[slug] = clamp(quantity);
  return next;
}

/** Adds one of each, and leaves the quantity of anything already in the bag. */
export const withAll = (cart: Cart, slugs: string[]): Cart => slugs.reduce((next, slug) => withQuantity(next, slug, Math.max(1, next[slug] ?? 0)), cart);

export function cartLines(cart: Cart): CartLine[] {
  return Object.entries(cart).flatMap(([slug, quantity]) => {
    const product = bySlug.get(slug);
    return canBuy(product) ? [{product, quantity, total: product.price * quantity}] : [];
  });
}

export const cartCount = (cart: Cart) => Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
export const cartTotal = (cart: Cart) => cartLines(cart).reduce((sum, line) => sum + line.total, 0);

export function parseSaved(raw: unknown): string[] {
  return Array.isArray(raw) ? [...new Set(raw.filter((slug): slug is string => typeof slug === 'string' && bySlug.has(slug)))] : [];
}

export const cartStore = createStore<Cart>('gamevault:bag', {}, parseCart);
export const savedStore = createStore<string[]>('gamevault:saved', [], parseSaved);
