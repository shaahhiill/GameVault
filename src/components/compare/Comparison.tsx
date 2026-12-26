'use client';

import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {HStack} from '@astryxdesign/core/HStack';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Selector} from '@astryxdesign/core/Selector';
import {Switch} from '@astryxdesign/core/Switch';
import {Scale, X} from 'lucide-react';
import Link from 'next/link';
import {products, type Product} from '@/data/products';
import {bySlug} from '@/lib/catalogue';
import {addCompared, comparableKind, compareRows, compareStore, MAX_COMPARED} from '@/lib/compare';
import {useIsReady, useStore} from '@/lib/useStore';
import {Price} from '../product/Price';
import {QuickAdd} from '../product/ProductActions';
import {Picture} from '../ui/Picture';
import styles from './Comparison.module.css';

export function Comparison() {
  const isReady = useIsReady();
  const slugs = useStore(compareStore);
  const [isShort, setIsShort] = useState(false);
  if (!isReady) return null;

  const items = slugs.flatMap((slug) => bySlug.get(slug) ?? []);
  const kind = items[0] && comparableKind(items[0]);
  if (!kind) {
    return (
      <EmptyState
        headingLevel={2}
        icon={<Scale size={40} strokeWidth={1.25} />}
        title="Nothing to compare yet"
        description="Press Compare on a console or a PC part, then add up to three more of the same kind."
        actions={
          <>
            <Button label="Browse PC parts" href="/pc-parts/" variant="primary" />
            <Button label="Browse consoles" href="/consoles/" />
          </>
        }
      />
    );
  }

  const others = products.filter((product) => comparableKind(product) === kind && !slugs.includes(product.slug));
  const rows = compareRows(items);
  const isSingle = items.length < 2;
  const shown = isShort && !isSingle ? rows.filter((row) => row.isDifferent) : rows;

  return (
    <>
      <HStack className={styles.bar}>
        {items.length < MAX_COMPARED && others.length > 0 && (
          <Selector
            // A new key empties the field after each choice.
            key={slugs.join()}
            label="Add another"
            placeholder={kind}
            options={others.map(({slug, name}) => ({value: slug, label: name}))}
            onChange={(slug) => {
              const product = bySlug.get(slug ?? '');
              if (product) compareStore.set(addCompared(slugs, product).slugs);
            }}
            presentation="adaptive"
            width="min(100%, 22rem)"
          />
        )}
        <HStack className={styles.options} vAlign="center">
          {!isSingle && <Switch label="Only show differences" value={isShort} onChange={setIsShort} />}
          <Button label="Clear all" variant="ghost" onClick={() => compareStore.set([])} />
        </HStack>
      </HStack>

      <section className={styles.scroller} tabIndex={0} aria-label="Comparison" data-scrolls>
        <table className={styles.table} data-count={items.length}>
          <caption className="visually-hidden">{kind}, side by side</caption>
          <thead>
            <tr>
              {items.map((product) => (
                <Head key={product.slug} product={product} onRemove={() => compareStore.set(slugs.filter((slug) => slug !== product.slug))} />
              ))}
            </tr>
          </thead>
          {shown.map(({label, values, isDifferent}) => (
            <tbody key={label} data-different={(isDifferent && !isSingle) || undefined}>
              <tr>
                <th scope="rowgroup" colSpan={items.length}>
                  <p className={styles.label}>
                    {label}
                    {!isDifferent && !isSingle && ', the same'}
                  </p>
                </th>
              </tr>
              <tr>
                {values.map((value, index) => (
                  <td key={items[index]!.slug}>{value ?? 'Not listed'}</td>
                ))}
              </tr>
            </tbody>
          ))}
        </table>
      </section>
      {isSingle && <p className="muted">Add at least one more to see how they differ.</p>}
    </>
  );
}

function Head({product, onRemove}: {product: Product; onRemove: () => void}) {
  return (
    <th scope="col">
      <figure className={styles.media} data-full-bleed={product.slug === 'nintendo-switch' || undefined}>
        <Picture className={styles.image} image={product.image} alt="" sizes="(min-width: 64rem) 280px, 45vw" />
      </figure>
      <Link className={styles.name} href={`/product/${product.slug}/`}>
        {product.name}
      </Link>
      <Price product={product} />
      <HStack className={styles.actions}>
        <QuickAdd product={product} />
        <IconButton label={`Remove ${product.name} from comparison`} variant="ghost" icon={<X size={20} aria-hidden />} onClick={onRemove} />
      </HStack>
    </th>
  );
}
