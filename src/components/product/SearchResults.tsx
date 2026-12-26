'use client';

import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Drawer as EmptyDrawer} from '@lucasmarkes/hairline/react';
import {games, searchProducts} from '@/lib/catalogue';
import {plural} from '@/lib/format';
import {SearchForm} from '../layout/SearchForm';
import {AddressQuery} from '../ui/AddressQuery';
import {ProductGrid} from './ProductCard';
import styles from './SearchResults.module.css';

const popular = games.filter((game) => game.bestSeller);

export function SearchResults() {
  const [address, setAddress] = useState('');
  const query = new URLSearchParams(address).get('q') ?? '';
  const found = searchProducts(query);
  const text = query.trim();

  return (
    <>
      <AddressQuery onChange={setAddress} />
      <section className={styles.form}>
        <SearchForm label="Search results" initial={query} size="lg" />
      </section>
      {!text ? (
        <>
          <h2 className={styles.heading}>Best-selling games</h2>
          <ProductGrid products={popular} priorityCount={2} />
        </>
      ) : (
        <>
          <p className={styles.status} role="status">
            {found.length === 0 ? `Nothing found for “${text}”` : `${plural(found.length, 'result')} for “${text}”`}
          </p>
          {found.length > 0 ? (
            <>
              <h2 className="visually-hidden">Matching products</h2>
              <ProductGrid products={found} />
            </>
          ) : (
            <EmptyState
              headingLevel={2}
              icon={<EmptyDrawer className={styles.figure} />}
              title="No matches"
              description="Check the spelling, or try a shorter word such as “zelda” or “ryzen”."
              actions={<Button label="Browse games" href="/games/" variant="primary" />}
            />
          )}
        </>
      )}
    </>
  );
}
