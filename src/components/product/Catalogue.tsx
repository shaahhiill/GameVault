'use client';

import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {HStack} from '@astryxdesign/core/HStack';
import {MultiSelector} from '@astryxdesign/core/MultiSelector';
import {Selector} from '@astryxdesign/core/Selector';
import {Drawer as EmptyDrawer} from '@lucasmarkes/hairline/react';
import {genres, partTypes, platforms, type Game, type Part, type Product} from '@/data/products';
import {games, partBrands, parts, sorts, sortProducts} from '@/lib/catalogue';
import {applySelection, readSelection, type FilterGroup} from '@/lib/filters';
import {plural} from '@/lib/format';
import {AddressQuery} from '../ui/AddressQuery';
import {CompareLink} from './ProductActions';
import {ProductGrid} from './ProductCard';
import styles from './Catalogue.module.css';

const gameFilters: FilterGroup<Game>[] = [
  {id: 'genre', label: 'Genre', options: genres, valuesOf: (game) => game.genres},
  {id: 'platform', label: 'Platform', options: platforms, valuesOf: (game) => game.platforms},
];

const partFilters: FilterGroup<Part>[] = [
  {id: 'type', label: 'Type', options: partTypes, valuesOf: (part) => [part.type]},
  {id: 'brand', label: 'Brand', options: partBrands, valuesOf: (part) => [part.brand]},
];

type Props<T extends Product> = {items: T[]; groups: FilterGroup<T>[]; noun: string};

/** The full list is in the static HTML, for search engines and slow connections. */
function Catalogue<T extends Product>({items, groups, noun}: Props<T>) {
  const [query, setQuery] = useState('');
  const params = new URLSearchParams(query);
  const selection = readSelection(params, groups as unknown as FilterGroup<never>[]);
  const sort = sorts.find(({value}) => value === params.get('sort'))?.value ?? 'featured';
  const shown = sortProducts(applySelection(items, groups, selection), sort);
  const isFiltered = Object.values(selection).some((values) => values.length > 0);

  // The filters live in the address, so a filtered page can be shared or reloaded.
  const update = (next: Record<string, string>) => {
    const changed = new URLSearchParams(query);
    for (const [key, value] of Object.entries(next)) {
      if (value) changed.set(key, value);
      else changed.delete(key);
    }
    const search = changed.toString();
    window.history.replaceState(null, '', search ? `?${search}` : window.location.pathname);
  };
  const clear = () => update(Object.fromEntries(groups.map(({id}) => [id, ''])));

  return (
    <>
      <AddressQuery onChange={setQuery} />
      <section className={styles.bar} aria-label="Filter and sort">
        {groups.map((group) => (
          <MultiSelector
            key={group.id}
            label={group.label}
            placeholder="All"
            options={[...group.options]}
            value={selection[group.id] ?? []}
            onChange={(values) => update({[group.id]: values.join(',')})}
            triggerDisplay="labels"
            presentation="adaptive"
            width="100%"
          />
        ))}
        <Selector
          label="Sort by"
          options={groups.some(({id}) => id === 'genre') ? sorts : sorts.filter(({value}) => value !== 'newest')}
          value={sort}
          onChange={(value) => update({sort: value === 'featured' ? '' : value})}
          presentation="adaptive"
          width="100%"
        />
      </section>
      <HStack className={styles.status} vAlign="center">
        <p role="status">{plural(shown.length, noun)}</p>
        <HStack>
          {isFiltered && <Button label="Clear filters" variant="ghost" onClick={clear} />}
          {noun === 'part' && <CompareLink />}
        </HStack>
      </HStack>
      {shown.length > 0 ? (
        <>
          <h2 className="visually-hidden">Products</h2>
          <ProductGrid products={shown} priorityCount={2} />
        </>
      ) : (
        <EmptyState
          headingLevel={2}
          icon={<EmptyDrawer className={styles.figure} />}
          title={`No ${noun}s match those filters`}
          description="Remove one of them to see more."
          actions={<Button label="Clear filters" variant="primary" onClick={clear} />}
        />
      )}
    </>
  );
}

export const GameCatalogue = () => <Catalogue items={games} groups={gameFilters} noun="game" />;
export const PartCatalogue = () => <Catalogue items={parts} groups={partFilters} noun="part" />;
