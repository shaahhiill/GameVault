import type {Product} from '@/data/products';
import {formatPrice} from '@/lib/format';

/** The one place that decides what to show when there is no price. */
export function priceLabel(product: Product): string {
  if (product.price !== null) return formatPrice(product.price);
  return product.category === 'game' && product.freeToPlay ? 'Free to play' : 'Not on sale yet';
}

export function Price({product, className}: {product: Product; className?: string}) {
  return <p className={className}>{priceLabel(product)}</p>;
}
