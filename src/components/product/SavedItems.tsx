'use client';

import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {HStack} from '@astryxdesign/core/HStack';
import {Heart, ShoppingBag} from 'lucide-react';
import {bySlug} from '@/lib/catalogue';
import {cartStore, savedStore, withQuantity} from '@/lib/cart';
import {plural} from '@/lib/format';
import {useBagDrawer} from '../cart/BagDrawer';
import {useIsReady, useStore} from '@/lib/useStore';
import {ProductGrid} from './ProductCard';
import styles from './Catalogue.module.css';

export function SavedItems() {
  const isReady = useIsReady();
  const saved = useStore(savedStore);
  const openBag = useBagDrawer();
  if (!isReady) return null;

  const products = saved.flatMap((slug) => bySlug.get(slug) ?? []);
  const buyable = products.filter((product) => product.price !== null);

  if (products.length === 0) {
    return (
      <EmptyState
        headingLevel={2}
        icon={<Heart size={40} strokeWidth={1.25} />}
        title="Nothing saved yet"
        description="Use the heart on any product to keep it here."
        actions={<Button label="Browse games" href="/games/" variant="primary" />}
      />
    );
  }

  return (
    <>
      <HStack className={styles.status} vAlign="center">
        <p role="status">{plural(products.length, 'item')}</p>
        {buyable.length > 0 && (
          <Button
            label="Add all to bag"
            variant="primary"
            icon={<ShoppingBag size={20} aria-hidden />}
            onClick={() => {
              cartStore.set(buyable.reduce((cart, {slug}) => withQuantity(cart, slug, Math.max(1, cart[slug] ?? 0)), cartStore.get()));
              openBag();
            }}
          />
        )}
      </HStack>
      <h2 className="visually-hidden">Your saved items</h2>
      <ProductGrid products={products} />
    </>
  );
}
