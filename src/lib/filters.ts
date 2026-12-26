import type {Product} from '@/data/products';

export type FilterGroup<T extends Product = Product> = {
  id: string;
  label: string;
  options: readonly string[];
  valuesOf: (product: T) => readonly string[];
};

export type Selection = Record<string, string[]>;

/** Reads ?genre=RPG,Shooter and ignores values that are not real options. */
export function readSelection(params: URLSearchParams, groups: FilterGroup<never>[]): Selection {
  return Object.fromEntries(
    groups.map((group) => [group.id, (params.get(group.id) ?? '').split(',').filter((value) => group.options.includes(value))]),
  );
}

/** Options inside a group widen the results; separate groups narrow them. */
export function applySelection<T extends Product>(items: T[], groups: FilterGroup<T>[], selection: Selection): T[] {
  return items.filter((item) =>
    groups.every((group) => {
      const chosen = selection[group.id] ?? [];
      return chosen.length === 0 || group.valuesOf(item).some((value) => chosen.includes(value));
    }),
  );
}
