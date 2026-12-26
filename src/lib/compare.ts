import type {Product} from '@/data/products';
import {bySlug, facts} from './catalogue';
import {createStore} from './storage';

export const MAX_COMPARED = 4;

/** Only products of one kind share the same details. Games have too few to compare. */
export function comparableKind(product: Product): string | null {
  if (product.category === 'game') return null;
  return product.category === 'console' ? 'Consoles' : product.type;
}

export function parseCompared(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const known = [...new Set(raw)].flatMap((slug) => bySlug.get(slug) ?? []).filter((product) => comparableKind(product) !== null);
  return known.filter((product) => comparableKind(product) === comparableKind(known[0]!)).slice(0, MAX_COMPARED).map(({slug}) => slug);
}

export type AddResult = {slugs: string[]; outcome: 'added' | 'full' | 'replaced'};

/** A product of another kind starts a new comparison. */
export function addCompared(slugs: string[], product: Product): AddResult {
  const first = bySlug.get(slugs[0] ?? '');
  if (first && comparableKind(first) !== comparableKind(product)) return {slugs: [product.slug], outcome: 'replaced'};
  if (slugs.includes(product.slug)) return {slugs, outcome: 'added'};
  return slugs.length >= MAX_COMPARED ? {slugs, outcome: 'full'} : {slugs: [...slugs, product.slug], outcome: 'added'};
}

export type CompareRow = {label: string; values: (string | null)[]; isDifferent: boolean};

/** One row per detail, in the order the products list them. null means the shop has no value for it. */
export function compareRows(products: Product[]): CompareRow[] {
  const details = products.map((product) => new Map(facts(product)));
  return [...new Set(details.flatMap((detail) => [...detail.keys()]))].map((label) => {
    const values = details.map((detail) => detail.get(label) ?? null);
    return {label, values, isDifferent: new Set(values).size > 1};
  });
}

export const compareStore = createStore<string[]>('gamevault:compare', [], parseCompared);
