'use client';

import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {useToast} from '@astryxdesign/core/Toast';
import {Cpu, Heart, Plus, Scale, ShoppingBag} from 'lucide-react';
import {useRouter} from 'next/navigation';
import type {Product} from '@/data/products';
import {buildStore} from '@/lib/builder';
import {cartStore, MAX_QUANTITY, savedStore, withQuantity} from '@/lib/cart';
import {addCompared, comparableKind, compareStore, MAX_COMPARED} from '@/lib/compare';
import {useBagDrawer} from '../cart/BagDrawer';
import {useStore} from '@/lib/useStore';
import styles from './ProductActions.module.css';

function useAddToBag(product: Product) {
  const toast = useToast();
  const openBag = useBagDrawer();

  return () => {
    const cart = cartStore.get();
    const quantity = cart[product.slug] ?? 0;
    const isFull = quantity >= MAX_QUANTITY;
    if (!isFull) cartStore.set(withQuantity(cart, product.slug, quantity + 1));
    const dismiss = toast({
      uniqueID: 'bag',
      body: isFull ? `You can order up to ${MAX_QUANTITY} of each item` : `${product.name} added to your bag`,
      endContent: (
        <Button
          label="View bag"
          variant="ghost"
          onClick={() => {
            dismiss();
            openBag();
          }}
        />
      ),
    });
  };
}

/** The compact version, for cards. */
export function QuickAdd({product}: {product: Product}) {
  const add = useAddToBag(product);
  return <IconButton label={`Add ${product.name} to bag`} icon={<Plus size={20} aria-hidden />} onClick={add} />;
}

export function AddToBag({product}: {product: Product}) {
  const add = useAddToBag(product);
  return <Button label="Add to bag" variant="primary" size="lg" icon={<ShoppingBag size={20} aria-hidden />} onClick={add} />;
}

function useSaved(product: Product) {
  const isSaved = useStore(savedStore).includes(product.slug);
  // Read at the press. For a moment after the page loads, useStore still returns an empty list.
  const toggle = () => {
    const saved = savedStore.get();
    savedStore.set(saved.includes(product.slug) ? saved.filter((slug) => slug !== product.slug) : [...saved, product.slug]);
  };
  return {isSaved, toggle};
}

function useCompared(product: Product) {
  const isCompared = useStore(compareStore).includes(product.slug);
  const toast = useToast();
  const router = useRouter();

  const toggle = () => {
    const slugs = compareStore.get(); // At the press, as in useSaved.
    if (slugs.includes(product.slug)) return compareStore.set(slugs.filter((slug) => slug !== product.slug));
    const next = addCompared(slugs, product);
    compareStore.set(next.slugs);
    const body = {
      added: next.slugs.length === 1 ? `${product.name} added. Choose another to compare it with` : `Comparing ${next.slugs.length} products`,
      full: `You can compare up to ${MAX_COMPARED} products. Remove one first`,
      replaced: `Started a new comparison with ${product.name}`,
    }[next.outcome];
    const dismiss = toast({
      uniqueID: 'compare',
      // Long enough to notice that a comparison was replaced, and undo it.
      ...(next.outcome === 'replaced' && {autoHideDuration: 10_000}),
      body,
      endContent: (
        <Button
          label={next.outcome === 'replaced' ? 'Undo' : 'View comparison'}
          variant="ghost"
          onClick={() => {
            dismiss();
            if (next.outcome === 'replaced') compareStore.set(slugs);
            else router.push('/compare/');
          }}
        />
      ),
    });
  };
  return {isCompared, toggle};
}

const scale = (isCompared: boolean) => <Scale className={isCompared ? styles.compared : undefined} size={20} aria-hidden />;

export function QuickCompare({product}: {product: Product}) {
  const {isCompared, toggle} = useCompared(product);
  if (!comparableKind(product)) return null;
  return <IconButton label={`Compare ${product.name}`} aria-pressed={isCompared} icon={scale(isCompared)} onClick={toggle} />;
}

export function CompareButton({product}: {product: Product}) {
  const {isCompared, toggle} = useCompared(product);
  if (!comparableKind(product)) return null;
  return <Button label={isCompared ? 'Comparing' : 'Compare'} size="lg" aria-pressed={isCompared} icon={scale(isCompared)} onClick={toggle} />;
}

/** The way back to a comparison that has been started. */
export function CompareLink() {
  const count = useStore(compareStore).length;
  return count > 0 && <Button label={`View comparison (${count})`} href="/compare/" icon={<Scale size={20} aria-hidden />} />;
}

/** Puts the part in the PC builder, replacing any other part of its type, and goes there. */
export function AddToBuild({product}: {product: Product}) {
  const router = useRouter();
  if (product.category !== 'part') return null;
  return (
    <Button
      label="Use in PC builder"
      size="lg"
      icon={<Cpu size={20} aria-hidden />}
      onClick={() => {
        buildStore.set({...buildStore.get(), [product.type]: product.slug});
        router.push('/pc-builder/');
      }}
    />
  );
}

const heart = (isSaved: boolean) => <Heart className={isSaved ? styles.saved : undefined} size={20} aria-hidden />;

export function QuickSave({product}: {product: Product}) {
  const {isSaved, toggle} = useSaved(product);
  return (
    <IconButton label={`${isSaved ? 'Remove' : 'Save'} ${product.name}`} aria-pressed={isSaved} icon={heart(isSaved)} onClick={toggle} />
  );
}

export function SaveButton({product}: {product: Product}) {
  const {isSaved, toggle} = useSaved(product);
  return <Button label={isSaved ? 'Saved' : 'Save for later'} size="lg" aria-pressed={isSaved} icon={heart(isSaved)} onClick={toggle} />;
}
