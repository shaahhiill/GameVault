'use client';

import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {useToast} from '@astryxdesign/core/Toast';
import {Heart, Plus, ShoppingBag} from 'lucide-react';
import type {Product} from '@/data/products';
import {cartStore, MAX_QUANTITY, savedStore, withQuantity} from '@/lib/cart';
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
  const saved = useStore(savedStore);
  const isSaved = saved.includes(product.slug);
  const toggle = () => savedStore.set(isSaved ? saved.filter((slug) => slug !== product.slug) : [...saved, product.slug]);
  return {isSaved, toggle};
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
