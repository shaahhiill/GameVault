'use client';

import {createContext, useContext, useState, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Drawer, DrawerHeader} from '@astryxdesign/core/Drawer';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Layout, LayoutContent, LayoutFooter} from '@astryxdesign/core/Layout';
import {VStack} from '@astryxdesign/core/VStack';
import {Basket} from '@lucasmarkes/hairline/react';
import {Minus, Plus} from 'lucide-react';
import Link from 'next/link';
import {cartCount, cartLines, cartStore, cartTotal, MAX_QUANTITY, withQuantity, type CartLine} from '@/lib/cart';
import {formatPrice, plural} from '@/lib/format';
import {Picture} from '../ui/Picture';
import {useStore} from '@/lib/useStore';
import styles from './Bag.module.css';

const BagContext = createContext<() => void>(() => {});

/** Returns a function that opens the bag from anywhere. */
export const useBagDrawer = () => useContext(BagContext);

export function BagProvider({children}: {children: ReactNode}) {
  const [isOpen, setIsOpen] = useState(false);
  const cart = useStore(cartStore);
  const lines = cartLines(cart);
  const count = cartCount(cart);
  const close = () => setIsOpen(false);

  return (
    <BagContext value={() => setIsOpen(true)}>
      {children}
      <Drawer isOpen={isOpen} onOpenChange={setIsOpen} label="Your bag" width={440} experimental={{isFullWidthOnMobile: true}}>
        <Layout
          header={<DrawerHeader title="Your bag" subtitle={count > 0 ? plural(count, 'item') : undefined} onOpenChange={setIsOpen} hasDivider />}
          content={
            <LayoutContent>
              {lines.length === 0 ? (
                <VStack className={styles.empty} vAlign="center">
                  <EmptyState
                    headingLevel={3}
                    icon={<Basket className={styles.figure} />}
                    title="Your bag is empty"
                    description="Add a game, a console or a part and it will wait here."
                    actions={<Button label="Browse games" variant="primary" href="/games/" onClick={close} />}
                  />
                </VStack>
              ) : (
                <ul className={styles.lines}>
                  {lines.map((line) => (
                    <Line key={line.product.slug} line={line} onNavigate={close} />
                  ))}
                </ul>
              )}
            </LayoutContent>
          }
          footer={
            lines.length > 0 ? (
              <LayoutFooter hasDivider>
                <VStack gap={4} className={styles.checkout}>
                  <p className={styles.total}>
                    Total <strong>{formatPrice(cartTotal(cart))}</strong>
                  </p>
                  <Button label="Go to checkout" variant="primary" size="lg" width="100%" href="/checkout/" onClick={close} />
                </VStack>
              </LayoutFooter>
            ) : undefined
          }
        />
      </Drawer>
    </BagContext>
  );
}

function Line({line: {product, quantity, total}, onNavigate}: {line: CartLine; onNavigate: () => void}) {
  const setQuantity = (next: number) => cartStore.set(withQuantity(cartStore.get(), product.slug, next));

  return (
    <li className={styles.line}>
      <BagThumbnail image={product.image} isPhoto={product.category !== 'game'} />
      <VStack className={styles.lineBody}>
        <Link className={styles.lineName} href={`/product/${product.slug}/`} onClick={onNavigate}>
          {product.name}
        </Link>
        <p>{formatPrice(total)}</p>
        <fieldset className={styles.controls}>
          <legend className="visually-hidden">Quantity of {product.name}</legend>
          <IconButton label={`Remove one ${product.name}`} icon={<Minus size={18} aria-hidden />} isDisabled={quantity === 1} onClick={() => setQuantity(quantity - 1)} />
          <output className={styles.quantity}>{quantity}</output>
          <IconButton label={`Add one ${product.name}`} icon={<Plus size={18} aria-hidden />} isDisabled={quantity === MAX_QUANTITY} onClick={() => setQuantity(quantity + 1)} />
          <Button label="Remove" variant="ghost" aria-label={`Remove ${product.name}`} onClick={() => setQuantity(0)} />
        </fieldset>
      </VStack>
    </li>
  );
}

export function BagThumbnail({image, isPhoto, size = 72}: {image: string; isPhoto: boolean; size?: 48 | 72}) {
  return (
    <figure className={styles.thumbnail} data-size={size} data-photo={isPhoto || undefined}>
      <Picture className={styles.thumbnailImage} image={image} alt="" sizes={`${size}px`} />
    </figure>
  );
}
