import {HStack} from '@astryxdesign/core/HStack';
import Link from 'next/link';
import type {Product} from '@/data/products';
import {descriptor} from '@/lib/catalogue';
import {Picture} from '../ui/Picture';
import {Price} from './Price';
import {QuickAdd, QuickCompare, QuickSave} from './ProductActions';
import styles from './ProductCard.module.css';

type Props = {product: Product; isPriority?: boolean; note?: string; className?: string};

/** Every product on the site is shown with this card. The name's link covers all of it. */
export function ProductCard({product, isPriority, note, className}: Props) {
  return (
    <article className={`${styles.card} ${className ?? ''}`}>
      <figure className={styles.media} data-category={product.category} data-full-bleed={product.slug === 'nintendo-switch' || undefined}>
        <Picture className={styles.image} image={product.image} alt="" sizes="(min-width: 1024px) 220px, (min-width: 640px) 31vw, 46vw" isPriority={isPriority} />
      </figure>
      <h3 className={styles.name}>
        <Link className={styles.link} href={`/product/${product.slug}/`}>
          {product.name}
        </Link>
      </h3>
      <p className={styles.note}>{note ?? descriptor(product)}</p>
      <footer className={styles.footer}>
        <Price product={product} className={styles.price} />
        {product.price !== null && <QuickAdd product={product} />}
      </footer>
      <HStack className={styles.save}>
        <QuickCompare product={product} />
        <QuickSave product={product} />
      </HStack>
    </article>
  );
}

export function ProductGrid({products, note, priorityCount = 0}: {products: Product[]; note?: (product: Product) => string; priorityCount?: number}) {
  return (
    <ul className={styles.grid}>
      {products.map((product, index) => (
        <li key={product.slug}>
          <ProductCard product={product} note={note?.(product)} isPriority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
